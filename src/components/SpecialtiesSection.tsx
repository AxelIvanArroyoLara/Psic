import React from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { specialties } from "../data/content";
import { colors, radius, shadows, spacing, typography } from "../theme/theme";
import { AnimatedSection } from "./AnimatedSection";
import { SectionTitle } from "./SectionTitle";

export function SpecialtiesSection() {
    const { width } = useWindowDimensions();
    const isMobile = width < 640;

    return (
        <View style={[styles.container, isMobile && styles.containerMobile]}>
            <SectionTitle
                eyebrow="Especialidades"
                title="Conviértete en quien realmente quieres ser"
                subtitle="La atención se organiza en tres líneas principales: terapia individual, terapia familiar y adicciones, trabajadas con enfoque integral y humano."
            />

            <View style={styles.grid}>
                {specialties.map((specialty, index) => (
                    <AnimatedSection
                        key={specialty.title}
                        delay={index * 120}
                        style={[
                            styles.card,
                            isMobile && styles.cardMobile,
                            index % 2 === 1 && styles.cardAlt,
                        ]}
                    >
                        <Text style={styles.cardNumber}>0{index + 1}</Text>
                        <Text style={[styles.cardTitle, isMobile && styles.cardTitleMobile]}>
                            {specialty.title}
                        </Text>
                        <Text style={styles.description}>{specialty.description}</Text>

                        <View style={styles.points}>
                            {specialty.points.map((point) => (
                                <View key={point} style={styles.point}>
                                    <Text style={styles.bullet}>•</Text>
                                    <Text style={styles.pointText}>{point}</Text>
                                </View>
                            ))}
                        </View>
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
        minWidth: 310,
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        padding: spacing.xl,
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
        padding: spacing.lg,
    },
    cardAlt: {
        backgroundColor: colors.accentSoft,
        borderColor: colors.border,
    },
    cardNumber: {
        color: colors.secondaryDark,
        fontFamily: typography.body,
        fontSize: 13,
        fontStyle: "italic",
        fontWeight: "400",
        marginBottom: spacing.md,
    },
    cardTitle: {
        color: colors.primaryDark,
        fontFamily: typography.heading,
        fontSize: 40,
        lineHeight: 44,
        fontWeight: "400",
        marginBottom: spacing.sm,
    },
    cardTitleMobile: {
        fontSize: 32,
        lineHeight: 36,
    },
    description: {
        color: colors.textMuted,
        fontSize: 16,
        lineHeight: 26,
        marginBottom: spacing.lg,
    },
    points: {
        gap: spacing.sm,
    },
    point: {
        flexDirection: "row",
        gap: spacing.sm,
        alignItems: "flex-start",
    },
    bullet: {
        color: colors.secondaryDark,
        fontFamily: typography.body,
        fontSize: 18,
        fontStyle: "italic",
        lineHeight: 24,
        fontWeight: "400",
    },
    pointText: {
        color: colors.text,
        fontFamily: typography.body,
        fontSize: 16,
        fontStyle: "italic",
        lineHeight: 24,
        flex: 1,
        fontWeight: "400",
    },
});
