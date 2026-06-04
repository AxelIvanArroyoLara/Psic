import React from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { colors, spacing, typography } from "../theme/theme";

type Props = {
    eyebrow?: string;
    title: string;
    subtitle?: string;
};

export function SectionTitle({ eyebrow, title, subtitle }: Props) {
    const { width } = useWindowDimensions();
    const isMobile = width < 640;

    return (
        <View style={[styles.container, isMobile && styles.containerMobile]}>
            {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
            <Text style={[styles.title, isMobile && styles.titleMobile]}>{title}</Text>
            {subtitle ? (
                <Text style={[styles.subtitle, isMobile && styles.subtitleMobile]}>
                    {subtitle}
                </Text>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: spacing.sm,
        marginBottom: spacing.lg,
        maxWidth: 820,
    },
    containerMobile: {
        marginBottom: spacing.md,
    },
    eyebrow: {
        color: colors.secondaryDark,
        fontFamily: typography.body,
        fontSize: 13,
        fontStyle: "italic",
        fontWeight: "400",
        textTransform: "uppercase",
        letterSpacing: 0,
    },
    title: {
        color: colors.primaryDark,
        fontFamily: typography.heading,
        fontSize: 48,
        lineHeight: 54,
        fontWeight: "400",
    },
    titleMobile: {
        fontSize: 34,
        lineHeight: 42,
    },
    subtitle: {
        color: colors.textMuted,
        fontSize: 17,
        lineHeight: 28,
    },
    subtitleMobile: {
        fontSize: 16,
        lineHeight: 25,
    },
});
