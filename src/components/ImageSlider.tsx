import React from "react";
import {
    Image,
    Platform,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from "react-native";
import { colors, radius, shadows, spacing, typography } from "../theme/theme";

const patientImages = [
    "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=520&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=520&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?q=80&w=520&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=520&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511988617509-a57c8a288659?q=80&w=520&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?q=80&w=520&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=520&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=520&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=520&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=520&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=520&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=520&auto=format&fit=crop",
];

const rows = [
    {
        className: "patient-marquee-track patient-marquee-left patient-marquee-slow",
        images: patientImages.slice(0, 6),
    },
    {
        className: "patient-marquee-track patient-marquee-right patient-marquee-medium",
        images: patientImages.slice(3, 9),
    },
    {
        className: "patient-marquee-track patient-marquee-left patient-marquee-fast",
        images: patientImages.slice(6, 12),
    },
];

export function ImageSlider() {
    const { width } = useWindowDimensions();
    const isMobile = width < 640;

    return (
        <View style={[styles.wrapper, isMobile && styles.wrapperMobile]}>
            {Platform.OS === "web" ? React.createElement("style", null, marqueeStyles) : null}

            <View style={[styles.marqueeStage, isMobile && styles.marqueeStageMobile]}>
                <View
                    style={[
                        styles.marqueeBackdrop,
                        isMobile && styles.marqueeBackdropMobile,
                        Platform.OS === "web" ? webStyles.marqueeBackdrop : null,
                    ]}
                >
                    {rows.map((row, rowIndex) => (
                        <View
                            key={row.className}
                            style={[
                                styles.marqueeRow,
                                rowIndex === 1 && styles.marqueeRowMiddle,
                                isMobile && styles.marqueeRowMobile,
                            ]}
                        >
                            {Platform.OS === "web"
                                ? React.createElement(
                                    "div",
                                    { className: row.className },
                                    renderWebImages(row.images),
                                    renderWebImages(row.images, true),
                                )
                                : renderNativeImages(row.images)}
                        </View>
                    ))}
                </View>

                <View style={[styles.contentCard, isMobile && styles.contentCardMobile]}>
                    <Text style={styles.kicker}>Historias que empiezan con calma</Text>
                    <Text style={[styles.title, isMobile && styles.titleMobile]}>
                        Muchas formas de volver a sentirte en paz
                    </Text>
                    <Text style={[styles.text, isMobile && styles.textMobile]}>
                        Más de 100 personas han iniciado un proceso de cambio con acompañamiento profesional,
                        humano y confidencial.
                    </Text>
                </View>
            </View>
        </View>
    );
}

function renderWebImages(images: string[], hidden = false) {
    return images.map((image, index) => (
        React.createElement(
            "img",
            {
                alt: "",
                "aria-hidden": true,
                className: "patient-marquee-photo",
                key: `${hidden ? "copy" : "main"}-${image}-${index}`,
                loading: "lazy",
                src: image,
            },
        )
    ));
}

function renderNativeImages(images: string[]) {
    return images.slice(0, 4).map((image, index) => (
        <Image
            key={`${image}-${index}`}
            source={{ uri: image }}
            style={styles.nativePhoto}
        />
    ));
}

const marqueeStyles = `
@keyframes patientMarqueeLeft {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-50%, 0, 0); }
}

@keyframes patientMarqueeRight {
  from { transform: translate3d(-50%, 0, 0); }
  to { transform: translate3d(0, 0, 0); }
}

.patient-marquee-track {
  align-items: center;
  display: flex;
  gap: 18px;
  width: max-content;
  will-change: transform;
}

.patient-marquee-left {
  animation-name: patientMarqueeLeft;
}

.patient-marquee-right {
  animation-name: patientMarqueeRight;
}

.patient-marquee-slow {
  animation: patientMarqueeLeft 46s linear infinite;
}

.patient-marquee-medium {
  animation: patientMarqueeRight 38s linear infinite;
}

.patient-marquee-fast {
  animation: patientMarqueeLeft 42s linear infinite;
}

.patient-marquee-photo {
  border: 1px solid rgba(255, 255, 255, 0.34);
  border-radius: 8px;
  flex: 0 0 auto;
  height: 112px;
  object-fit: cover;
  opacity: 0.42;
  width: 168px;
}

@media (max-width: 640px) {
  .patient-marquee-track {
    gap: 12px;
  }

  .patient-marquee-photo {
    height: 86px;
    width: 128px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .patient-marquee-track {
    animation: none;
    transform: translate3d(0, 0, 0);
  }
}
`;

const styles = StyleSheet.create({
    wrapper: {
        width: "100%",
        maxWidth: 1180,
        alignSelf: "center",
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.xl,
    },
    wrapperMobile: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.lg,
    },
    marqueeStage: {
        minHeight: 450,
        borderRadius: radius.lg,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.primaryDark,
        justifyContent: "center",
        position: "relative",
        ...shadows.soft,
    },
    marqueeStageMobile: {
        minHeight: 430,
    },
    marqueeBackdrop: {
        ...StyleSheet.absoluteFill,
        justifyContent: "center",
        gap: spacing.md,
        opacity: 0.9,
    },
    marqueeBackdropMobile: {
        gap: spacing.sm,
    },
    marqueeRow: {
        height: 118,
        overflow: "hidden",
        justifyContent: "center",
        transform: [{ rotate: "-2deg" }],
    },
    marqueeRowMiddle: {
        transform: [{ rotate: "2deg" }],
        marginLeft: -56,
    },
    marqueeRowMobile: {
        height: 92,
    },
    contentCard: {
        width: "62%",
        maxWidth: 690,
        marginLeft: spacing.xl,
        backgroundColor: "rgba(247, 250, 252, 0.92)",
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: "rgba(216, 226, 238, 0.88)",
        padding: spacing.lg,
        gap: spacing.md,
    },
    contentCardMobile: {
        width: "auto",
        marginHorizontal: spacing.md,
        padding: spacing.md,
        gap: spacing.sm,
    },
    kicker: {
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
        fontSize: 40,
        lineHeight: 46,
        fontWeight: "400",
    },
    titleMobile: {
        fontSize: 30,
        lineHeight: 34,
    },
    text: {
        color: colors.text,
        fontFamily: typography.body,
        fontSize: 18,
        fontStyle: "italic",
        lineHeight: 28,
        fontWeight: "400",
    },
    textMobile: {
        fontSize: 16,
        lineHeight: 24,
    },
    nativePhoto: {
        width: 150,
        height: 100,
        borderRadius: radius.lg,
        opacity: 0.42,
        marginRight: spacing.md,
    },
});

const webStyles: Record<string, any> = {
    marqueeBackdrop: {
        background:
            "linear-gradient(90deg, rgba(16, 35, 63, 0.94), rgba(29, 78, 137, 0.52), rgba(16, 35, 63, 0.92))",
        maskImage:
            "linear-gradient(90deg, transparent 0%, #000 11%, #000 89%, transparent 100%)",
        WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, #000 11%, #000 89%, transparent 100%)",
    },
};
