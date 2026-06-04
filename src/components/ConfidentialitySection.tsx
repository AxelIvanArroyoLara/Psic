import React from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { confidentialityCards } from "../data/content";
import { colors, radius, shadows, spacing, typography } from "../theme/theme";
import { AnimatedSection } from "./AnimatedSection";
import { SectionTitle } from "./SectionTitle";

export function ConfidentialitySection() {
    const { width } = useWindowDimensions();
    const isMobile = width < 640;

    return (
        <View style={[styles.container, isMobile && styles.containerMobile]}>
            <SectionTitle
                eyebrow="Confianza"
                title="Un espacio seguro, profesional y confidencial"
                subtitle="La atención psicológica requiere privacidad, respeto y sensibilidad en cada proceso."
            />

            <View style={styles.grid}>
                {confidentialityCards.map((card, index) => (
                    <AnimatedSection
                        key={card.title}
                        delay={index * 100}
                        style={[styles.card, isMobile && styles.cardMobile]}
                    >
                        <Text style={[styles.title, isMobile && styles.titleMobile]}>
                            {card.title}
                        </Text>
                        <Text style={styles.text}>{card.text}</Text>
                    </AnimatedSection>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        maxWidth: 1180,
        alignSelf: "center",
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.xxl,
    },
    containerMobile: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xl,
    },
    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: spacing.lg,
    },
    card: {
        flex: 1,
        minWidth: 250,
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        padding: spacing.lg,
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.soft,
    },
    cardMobile: {
        flexBasis: "100%",
        flexGrow: 0,
        flexShrink: 0,
        minWidth: 0,
        width: "100%",
    },
    title: {
        color: colors.primaryDark,
        fontFamily: typography.heading,
        fontSize: 30,
        lineHeight: 34,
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
