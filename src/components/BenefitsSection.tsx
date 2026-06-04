import React from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { benefits } from "../data/content";
import { colors, radius, spacing, typography } from "../theme/theme";
import { SectionTitle } from "./SectionTitle";

export function BenefitsSection() {
    const { width } = useWindowDimensions();
    const isMobile = width < 640;

    return (
        <View style={[styles.container, isMobile && styles.containerMobile]}>
            <SectionTitle
                eyebrow="Bienestar emocional"
                title="¿Por qué iniciar terapia?"
                subtitle="Pedir ayuda también es una forma de fortaleza."
            />

            <View style={styles.list}>
                {benefits.map((benefit, index) => (
                    <View key={benefit} style={[styles.item, isMobile && styles.itemMobile]}>
                        <Text style={styles.check}>{index + 1}</Text>
                        <Text style={[styles.text, isMobile && styles.textMobile]}>
                            {benefit}
                        </Text>
                    </View>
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
    list: {
        gap: spacing.md,
    },
    item: {
        backgroundColor: colors.surface,
        borderRadius: radius.md,
        padding: spacing.lg,
        borderWidth: 1,
        borderColor: colors.border,
        flexDirection: "row",
        gap: spacing.md,
        alignItems: "flex-start",
    },
    itemMobile: {
        padding: spacing.md,
    },
    check: {
        minWidth: 32,
        color: colors.secondaryDark,
        fontFamily: typography.body,
        fontSize: 18,
        fontStyle: "italic",
        fontWeight: "400",
    },
    text: {
        color: colors.text,
        fontFamily: typography.body,
        fontSize: 18,
        fontStyle: "italic",
        lineHeight: 29,
        fontWeight: "400",
        flex: 1,
    },
    textMobile: {
        fontSize: 16,
        lineHeight: 25,
    },
});
