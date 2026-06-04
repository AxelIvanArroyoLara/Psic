import React from "react";
import { Image, ImageSourcePropType, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { professionalInfo } from "../data/content";
import { colors, radius, shadows, spacing, typography } from "../theme/theme";
import { SectionTitle } from "./SectionTitle";

const therapySessionImage = require("../../210f3003-2005-4c97-bcdc-c0a89115441f.png") as ImageSourcePropType;

export function AboutSection() {
    const { width } = useWindowDimensions();
    const isMobile = width < 640;

    return (
        <View style={[styles.container, isMobile && styles.containerMobile]}>
            <View style={[styles.imageCard, isMobile && styles.imageCardMobile]}>
                <Image
                    source={therapySessionImage}
                    style={[styles.image, isMobile && styles.imageMobile]}
                />
                <View style={styles.caption}>
                    <Text style={styles.captionText}>Más de 20 años acompañando procesos terapéuticos</Text>
                </View>
            </View>

            <View style={[styles.content, isMobile && styles.contentMobile]}>
                <SectionTitle
                    eyebrow="Sobre mí"
                    title={professionalInfo.name}
                    subtitle="Acompañamiento psicológico desde un enfoque humano, integral y confidencial."
                />

                <Text style={styles.paragraph}>
                    La Psic. Guillermina Lara Anguiano brinda acompañamiento psicológico
                    centrado en ayudar a las personas a comprender sus emociones,
                    fortalecer sus relaciones y desarrollar herramientas para vivir con
                    mayor bienestar.
                </Text>

                <View style={styles.infoBox}>
                    <Text style={styles.infoText}>{professionalInfo.license}</Text>
                    <Text style={styles.infoText}>Especialidad: Terapia individual</Text>
                    <Text style={styles.infoText}>Especialidad: Terapia familiar</Text>
                    <Text style={styles.infoText}>Especialidad: Adicciones</Text>
                    <Text style={styles.infoText}>
                        Experiencia: Más de 20 años acompañando procesos terapéuticos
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
        paddingVertical: spacing.xxl,
        flexDirection: "row",
        flexWrap: "wrap",
        gap: spacing.xl,
        alignItems: "center",
    },
    containerMobile: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xl,
        gap: spacing.lg,
    },
    imageCard: {
        flex: 1,
        minWidth: 310,
        borderRadius: radius.lg,
        overflow: "hidden",
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.soft,
    },
    imageCardMobile: {
        flexBasis: "100%",
        flexGrow: 0,
        flexShrink: 0,
        minWidth: 0,
        width: "100%",
    },
    image: {
        width: "100%",
        height: 430,
    },
    imageMobile: {
        height: 280,
    },
    caption: {
        backgroundColor: colors.primaryDark,
        padding: spacing.lg,
    },
    captionText: {
        color: colors.surfaceWarm,
        fontFamily: typography.body,
        fontSize: 16,
        fontStyle: "italic",
        lineHeight: 24,
        fontWeight: "400",
    },
    content: {
        flex: 1,
        minWidth: 320,
    },
    contentMobile: {
        flexBasis: "100%",
        flexGrow: 0,
        flexShrink: 0,
        minWidth: 0,
        width: "100%",
    },
    paragraph: {
        color: colors.textMuted,
        fontSize: 17,
        lineHeight: 28,
        marginBottom: spacing.lg,
    },
    infoBox: {
        backgroundColor: colors.surfaceWarm,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        padding: spacing.lg,
        gap: spacing.sm,
    },
    infoText: {
        color: colors.text,
        fontFamily: typography.body,
        fontSize: 16,
        fontStyle: "italic",
        lineHeight: 24,
        fontWeight: "400",
    },
});
