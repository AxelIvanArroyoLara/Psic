import React, { useEffect } from "react";
import { LayoutChangeEvent, ViewProps } from "react-native";
import Animated, {
    SharedValue,
    useAnimatedReaction,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withTiming,
} from "react-native-reanimated";

type Props = ViewProps & {
    delay?: number;
    scrollY?: SharedValue<number>;
    viewportHeight?: number;
};

export function AnimatedSection({
    children,
    delay = 0,
    scrollY,
    viewportHeight = 800,
    style,
    onLayout,
    ...props
}: Props) {
    const layoutTop = useSharedValue(0);
    const layoutReady = useSharedValue(0);
    const progress = useSharedValue(0);

    useEffect(() => {
        if (scrollY) {
            return;
        }

        progress.value = withDelay(delay, withTiming(1, { duration: 760 }));
    }, [delay, progress, scrollY]);

    useAnimatedReaction(
        () => {
            if (!scrollY || layoutReady.value === 0) {
                return false;
            }

            return scrollY.value + viewportHeight > layoutTop.value + 90;
        },
        (isVisible, wasVisible) => {
            if (isVisible && !wasVisible && progress.value < 1) {
                progress.value = withDelay(delay, withTiming(1, { duration: 860 }));
            }
        },
        [delay, viewportHeight],
    );

    function handleLayout(event: LayoutChangeEvent) {
        layoutTop.value = event.nativeEvent.layout.y;
        layoutReady.value = 1;
        onLayout?.(event);
    }

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: progress.value,
        transform: [
            { translateY: (1 - progress.value) * 34 },
            { scale: 0.985 + progress.value * 0.015 },
        ],
    }));

    return (
        <Animated.View onLayout={handleLayout} style={[animatedStyle, style]} {...props}>
            {children}
        </Animated.View>
    );
}
