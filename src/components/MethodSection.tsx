import React from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { methodSteps } from "../data/content";
import { colors, radius, spacing, typography } from "../theme/theme";
import { AnimatedSection } from "./AnimatedSection";
import { SectionTitle } from "./SectionTitle";

export function MethodSection() {
    const { width } = useWindowDimensions();
    const isMobile = width < 640;

    return (
        <View style={[styles.container, isMobile && styles.containerMobile]}>
            <View style={styles.inner}>
                <SectionTitle
                    eyebrow="Método integral"
                    title="Un proceso para acompañarte paso a paso"
                    subtitle="La terapia se adapta a tu historia, tu contexto y tu ritmo personal."
                />

                <View style={styles.grid}>
                    {methodSteps.map((step, index) => (
                        <AnimatedSection
                            key={step.title}
                            delay={index * 120}
                            style={[styles.card, isMobile && styles.cardMobile]}
                        >
                            <Text style={styles.number}>0{index + 1}</Text>
                            <Text style={[styles.title, isMobile && styles.titleMobile]}>
                                {step.title}
                            </Text>
                            <Text style={styles.text}>{step.text}</Text>
                        </AnimatedSection>
                    ))}
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.backgroundDeep,
        paddingVertical: spacing.xxl,
        paddingHorizontal: spacing.lg,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: colors.border,
    },
    containerMobile: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xl,
    },
    inner: {
        width: "100%",
        maxWidth: 1180,
        alignSelf: "center",
    },
    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: spacing.lg,
    },
    card: {
        flex: 1,
        minWidth: 240,
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        padding: spacing.lg,
        borderWidth: 1,
        borderColor: colors.border,
    },
    cardMobile: {
        flexBasis: "100%",
        flexGrow: 0,
        flexShrink: 0,
        minWidth: 0,
        width: "100%",
    },
    number: {
        color: colors.secondaryDark,
        fontFamily: typography.body,
        fontSize: 14,
        fontStyle: "italic",
        fontWeight: "400",
        marginBottom: spacing.md,
    },
    title: {
        color: colors.primaryDark,
        fontFamily: typography.heading,
        fontSize: 32,
        lineHeight: 36,
        fontWeight: "400",
        marginBottom: spacing.sm,
    },
    titleMobile: {
        fontSize: 28,
        lineHeight: 32,
    },
    text: {
        color: colors.textMuted,
        fontSize: 16,
        lineHeight: 25,
    },
});
