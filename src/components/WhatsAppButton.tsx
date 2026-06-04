import React from "react";
import {
    GestureResponderEvent,
    Pressable,
    StyleSheet,
    StyleProp,
    Text,
    ViewStyle,
} from "react-native";
import { colors, radius, shadows, typography } from "../theme/theme";
import { openWhatsApp } from "../utils/whatsapp";

type Props = {
    label?: string;
    style?: StyleProp<ViewStyle>;
    message?: string;
    onPress?: (event: GestureResponderEvent) => void;
};

export function WhatsAppButton({
    label = "Agendar cita por WhatsApp",
    style,
    message,
    onPress,
}: Props) {
    return (
        <Pressable
            onPress={(event) => {
                if (onPress) {
                    onPress(event);
                    return;
                }

                openWhatsApp(message);
            }}
            style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
                style,
            ]}
        >
            <Text style={styles.text}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.primary,
        paddingVertical: 13,
        paddingHorizontal: 22,
        borderRadius: radius.lg,
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "flex-start",
        ...shadows.glow,
    },
    buttonPressed: {
        opacity: 0.86,
        transform: [{ scale: 0.98 }],
    },
    text: {
        color: "#FFFFFF",
        fontFamily: typography.body,
        fontSize: 16,
        fontStyle: "italic",
        fontWeight: "400",
        letterSpacing: 0,
    },
});
