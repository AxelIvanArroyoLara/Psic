import React from "react";
import { Image, ImageSourcePropType, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { professionalInfo } from "../data/content";
import { colors, radius, shadows, spacing, typography } from "../theme/theme";
import { TrustBadges } from "./TrustBadges";
import { WhatsAppButton } from "./WhatsAppButton";

type Props = {
    onSpecialtiesPress: () => void;
};

const serenityImage = require("../../2f4f52f0-e59f-4c77-ab54-8899f0d6b3fd.png") as ImageSourcePropType;

export function HeroSection({ onSpecialtiesPress }: Props) {
    const { width } = useWindowDimensions();
    const isMobile = width < 640;

    return (
        <View style={[styles.container, isMobile && styles.containerMobile]}>
            <View style={[styles.content, isMobile && styles.contentMobile]}>
                <Text style={styles.kicker}>Psicología profesional y humana</Text>
                <Text style={[styles.title, isMobile && styles.titleMobile]}>
                    {professionalInfo.heroTitle}
                </Text>
                <Text style={[styles.subtitle, isMobile && styles.subtitleMobile]}>
                    {professionalInfo.heroSubtitle}
                </Text>

                <TrustBadges />

                <View style={[styles.actions, isMobile && styles.actionsMobile]}>
                    <WhatsAppButton style={isMobile ? styles.actionButtonMobile : undefined} />
                    <Text onPress={onSpecialtiesPress} style={styles.secondaryAction}>
                        Conocer especialidades
                    </Text>
                </View>
            </View>

            <View style={[styles.visual, isMobile && styles.visualMobile]}>
                <View style={styles.panel}>
                    <Text style={styles.panelText}>Serenidad, claridad y presencia profesional</Text>
                </View>
                <Image
                    source={serenityImage}
                    style={[styles.image, isMobile && styles.imageMobile]}
                />
                <View style={styles.cardBody}>
                    <Text style={styles.cardTitle}>Un espacio seguro para hablar</Text>
                    <Text style={styles.cardText}>
                        Atención confidencial, cálida y enfocada en tu bienestar emocional.
                    </Text>
                </View>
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
        paddingTop: 68,
        paddingBottom: 34,
        flexDirection: "row",
        gap: spacing.xl,
        alignItems: "center",
        flexWrap: "wrap",
    },
    containerMobile: {
        paddingHorizontal: spacing.md,
        paddingTop: spacing.xl,
        paddingBottom: spacing.lg,
        gap: spacing.lg,
    },
    content: {
        flex: 1,
        minWidth: 320,
        gap: spacing.lg,
    },
    contentMobile: {
        minWidth: 0,
        width: "100%",
        gap: spacing.md,
    },
    kicker: {
        color: colors.secondaryDark,
        fontFamily: typography.body,
        fontSize: 15,
        fontStyle: "italic",
        fontWeight: "400",
        textTransform: "uppercase",
        letterSpacing: 0,
    },
    title: {
        color: colors.primaryDark,
        fontFamily: typography.heading,
        fontSize: 70,
        lineHeight: 76,
        fontWeight: "400",
        maxWidth: 620,
    },
    titleMobile: {
        fontSize: 50,
        lineHeight: 60,
        maxWidth: "100%",
    },
    subtitle: {
        color: colors.textMuted,
        fontSize: 20,
        lineHeight: 32,
        maxWidth: 650,
    },
    subtitleMobile: {
        fontSize: 17,
        lineHeight: 27,
    },
    actions: {
        flexDirection: "row",
        alignItems: "center",
        flexWrap: "wrap",
        gap: spacing.lg,
    },
    actionsMobile: {
        flexDirection: "column",
        alignItems: "stretch",
        gap: spacing.md,
        width: "100%",
    },
    actionButtonMobile: {
        alignSelf: "stretch",
        width: "100%",
    },
    secondaryAction: {
        color: colors.primary,
        fontFamily: typography.body,
        fontSize: 16,
        fontStyle: "italic",
        fontWeight: "400",
        textDecorationLine: "underline",
    },
    visual: {
        width: 420,
        minWidth: 310,
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.soft,
    },
    visualMobile: {
        width: "100%",
        minWidth: 0,
    },
    panel: {
        backgroundColor: colors.primaryDark,
        borderBottomWidth: 1,
        borderBottomColor: colors.plum,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
    },
    panelText: {
        color: colors.surface,
        fontFamily: typography.body,
        fontSize: 14,
        fontStyle: "italic",
        fontWeight: "400",
        textTransform: "uppercase",
        letterSpacing: 0,
    },
    image: {
        width: "100%",
        height: 330,
    },
    imageMobile: {
        height: 240,
    },
    cardBody: {
        padding: spacing.lg,
        gap: spacing.sm,
    },
    cardTitle: {
        color: colors.primaryDark,
        fontFamily: typography.heading,
        fontSize: 30,
        lineHeight: 34,
        fontWeight: "400",
    },
    cardText: {
        color: colors.textMuted,
        fontSize: 16,
        lineHeight: 24,
    },
});
