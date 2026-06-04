import React from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { professionalInfo } from "../data/content";
import { colors, radius, spacing, typography } from "../theme/theme";
import { WhatsAppButton } from "./WhatsAppButton";

export function FinalCTA() {
    const { width } = useWindowDimensions();
    const isMobile = width < 640;

    return (
        <View style={[styles.wrapper, isMobile && styles.wrapperMobile]}>
            <View style={[styles.container, isMobile && styles.containerMobile]}>
                <Text style={styles.eyebrow}>Comienza con un mensaje</Text>
                <Text style={[styles.title, isMobile && styles.titleMobile]}>
                    Da el primer paso hacia una vida más plena
                </Text>
                <Text style={[styles.text, isMobile && styles.textMobile]}>
                    Escribir para pedir información puede ser el inicio de un proceso
                    importante para ti o para tu familia.
                </Text>

                <WhatsAppButton
                    label="Enviar mensaje por WhatsApp"
                    style={[styles.button, isMobile && styles.buttonMobile]}
                />

                <Text style={styles.phone}>
                    Respuesta por WhatsApp al número {professionalInfo.phone}
                </Text>

                <Text style={styles.disclaimer}>
                    Si estás atravesando una emergencia o existe riesgo inmediato para ti
                    o para otra persona, comunícate con servicios de emergencia de tu
                    localidad.
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.xxl,
    },
    wrapperMobile: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xl,
    },
    container: {
        width: "100%",
        maxWidth: 1180,
        alignSelf: "center",
        backgroundColor: colors.primaryDark,
        borderRadius: radius.lg,
        padding: spacing.xxl,
        gap: spacing.lg,
        borderWidth: 1,
        borderColor: colors.plum,
    },
    containerMobile: {
        padding: spacing.lg,
        gap: spacing.md,
    },
    eyebrow: {
        color: colors.secondary,
        fontFamily: typography.body,
        fontSize: 13,
        fontStyle: "italic",
        fontWeight: "400",
        textTransform: "uppercase",
        letterSpacing: 0,
    },
    title: {
        color: "#FFFFFF",
        fontFamily: typography.heading,
        fontSize: 56,
        lineHeight: 62,
        fontWeight: "400",
        maxWidth: 720,
    },
    titleMobile: {
        fontSize: 38,
        lineHeight: 46,
    },
    text: {
        color: "#DDE8F4",
        fontSize: 18,
        lineHeight: 28,
        maxWidth: 700,
    },
    textMobile: {
        fontSize: 16,
        lineHeight: 25,
    },
    button: {
        backgroundColor: colors.primary,
    },
    buttonMobile: {
        alignSelf: "stretch",
    },
    phone: {
        color: "#FFFFFF",
        fontFamily: typography.body,
        fontSize: 16,
        fontStyle: "italic",
        fontWeight: "400",
        lineHeight: 23,
    },
    disclaimer: {
        color: "#B9C8DA",
        fontSize: 13,
        lineHeight: 20,
        maxWidth: 760,
        marginTop: spacing.md,
    },
});
