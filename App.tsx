import "react-native-gesture-handler";
import React, { useRef, useState } from "react";
import {
  LayoutChangeEvent,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import Animated, {
  runOnJS,
  useAnimatedReaction,
  useAnimatedScrollHandler,
  useSharedValue,
} from "react-native-reanimated";
import { AboutSection } from "./src/components/AboutSection";
import { AnimatedSection } from "./src/components/AnimatedSection";
import { BenefitsSection } from "./src/components/BenefitsSection";
import { ConfidentialitySection } from "./src/components/ConfidentialitySection";
import { FinalCTA } from "./src/components/FinalCTA";
import { HeroSection } from "./src/components/HeroSection";
import { ImageSlider } from "./src/components/ImageSlider";
import { MethodSection } from "./src/components/MethodSection";
import { SpecialtiesSection } from "./src/components/SpecialtiesSection";
import { WhatsAppButton } from "./src/components/WhatsAppButton";
import { colors, spacing, typography } from "./src/theme/theme";

type SectionKey =
  | "home"
  | "stories"
  | "specialties"
  | "about"
  | "method"
  | "benefits"
  | "trust"
  | "contact";

const navItems: Array<{ key: SectionKey; label: string }> = [
  { key: "home", label: "Inicio" },
  { key: "stories", label: "Historias" },
  { key: "specialties", label: "Especialidades" },
  { key: "about", label: "Sobre mí" },
  { key: "method", label: "Método" },
  { key: "benefits", label: "Bienestar" },
  { key: "trust", label: "Confianza" },
  { key: "contact", label: "Contacto" },
];

export default function App() {
  const scrollRef = useRef<any>(null);
  const webScrollFrame = useRef<number | null>(null);
  const sectionOffsets = useRef<Partial<Record<SectionKey, number>>>({});
  const [activeSection, setActiveSection] = useState<SectionKey>("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);
  const scrollY = useSharedValue(0);
  const { height, width } = useWindowDimensions();
  const isMobile = width < 640;
  const isHeaderCompact = width < 1320;

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  useAnimatedReaction(
    () => scrollY.value > 28,
    (isScrolled, wasScrolled) => {
      if (isScrolled !== wasScrolled) {
        runOnJS(setIsHeaderScrolled)(isScrolled);
      }
    },
  );

  function getWebPageScroller() {
    const documentRef = (globalThis as any).document;

    if (!documentRef) {
      return undefined;
    }

    return Array.from(documentRef.querySelectorAll("div")).find((node: any) => (
      node.scrollHeight > node.clientHeight + 1
    )) as any;
  }

  function cancelWebScrollAnimation() {
    const globalRef = globalThis as any;

    if (webScrollFrame.current !== null) {
      globalRef.cancelAnimationFrame?.(webScrollFrame.current);
      webScrollFrame.current = null;
    }
  }

  function registerSection(key: SectionKey) {
    return (event: LayoutChangeEvent) => {
      sectionOffsets.current[key] = event.nativeEvent.layout.y;
    };
  }

  function scrollToSection(key: SectionKey) {
    setActiveSection(key);

    function animateWebScroll(scroller: any, targetY: number) {
      const globalRef = globalThis as any;
      const requestFrame = globalRef.requestAnimationFrame;
      const cancelFrame = globalRef.cancelAnimationFrame;
      const now = globalRef.performance?.now?.bind(globalRef.performance) ?? Date.now;

      if (!scroller?.scrollTo || !requestFrame) {
        if (typeof scroller.scrollTop === "number") {
          scroller.scrollTop = targetY;
        }
        scroller?.scrollTo?.({ top: targetY, behavior: "smooth" });
        return;
      }

      if (webScrollFrame.current !== null) {
        cancelFrame?.(webScrollFrame.current);
      }

      const startY = scroller.scrollTop ?? 0;
      const distance = targetY - startY;
      const duration = Math.min(1500, Math.max(950, Math.abs(distance) * 0.42));
      const startedAt = now();
      const previousScrollBehavior = scroller.style?.scrollBehavior;

      if (scroller.style) {
        scroller.style.scrollBehavior = "auto";
      }

      const easeInOutCubic = (value: number) => (
        value < 0.5
          ? 4 * value * value * value
          : 1 - Math.pow(-2 * value + 2, 3) / 2
      );

      const step = () => {
        const elapsed = now() - startedAt;
        const progress = Math.min(elapsed / duration, 1);
        const nextY = startY + distance * easeInOutCubic(progress);

        scroller.scrollTo({ top: nextY, behavior: "auto" });
        scroller.scrollTop = nextY;

        if (progress < 1) {
          webScrollFrame.current = requestFrame(step);
          return;
        }

        if (scroller.style) {
          scroller.style.scrollBehavior = previousScrollBehavior;
        }
        scroller.scrollTop = targetY;
        webScrollFrame.current = null;
      };

      webScrollFrame.current = requestFrame(step);
    }

    function runWebScroll() {
      const documentRef = (globalThis as any).document;
      const sectionNode = documentRef?.getElementById?.(`section-${key}`);

      if (!sectionNode) {
        return;
      }

      const pageScroller = getWebPageScroller();
      const headerNode = documentRef.querySelector("header");
      const headerHeight = headerNode?.getBoundingClientRect?.().height ?? 0;
      const effectiveHeaderHeight = isMobile ? Math.min(headerHeight, 82) : headerHeight;
      const sectionTop = sectionNode.getBoundingClientRect?.().top ?? sectionNode.offsetTop;
      const scrollerTop = pageScroller?.getBoundingClientRect?.().top ?? 0;
      const currentScrollTop = pageScroller?.scrollTop ?? 0;
      const anchorGap = isHeaderCompact ? 58 : 24;
      const targetY = Math.max(
        currentScrollTop + sectionTop - scrollerTop - effectiveHeaderHeight - anchorGap,
        0,
      );

      if (pageScroller?.scrollTo) {
        cancelWebScrollAnimation();
        animateWebScroll(pageScroller, targetY);
      } else {
        sectionNode.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      (globalThis as any).history?.replaceState?.(null, "", `#section-${key}`);
    }

    if (Platform.OS === "web") {
      if (isMenuOpen) {
        setIsMenuOpen(false);
        (globalThis as any).setTimeout?.(runWebScroll, 260);
        return;
      }

      runWebScroll();
      return;
    }

    setIsMenuOpen(false);
    const measuredY = sectionOffsets.current[key] ?? 0;
    scrollRef.current?.scrollTo?.({ y: Math.max(measuredY - 18, 0), animated: true });
  }

  function renderHeader() {
    if (Platform.OS === "web") {
      return React.createElement(
        "header",
        {
          style: {
            ...webStyles.header,
            ...(isHeaderScrolled ? webStyles.headerScrolled : null),
            ...(isHeaderCompact ? webStyles.headerCompact : null),
          },
        },
        React.createElement(
          "a",
          {
            href: "#section-home",
            onClick: (event: any) => {
              event.preventDefault();
              scrollToSection("home");
            },
            style: { ...webStyles.brand, ...(isHeaderCompact ? webStyles.brandCompact : null) },
          },
          React.createElement(
            "span",
            { style: { ...webStyles.logo, ...(isHeaderCompact ? webStyles.logoCompact : null) } },
            "Guillermina Lara Anguiano",
          ),
          React.createElement("span", { style: webStyles.logoSub }, "Psicóloga familiar y adicciones"),
        ),
        isMobile
          ? React.createElement(
              "button",
              {
                "aria-expanded": isMenuOpen,
                "aria-controls": "mobile-navigation",
                onClick: () => setIsMenuOpen((current) => !current),
                style: webStyles.menuButton,
                type: "button",
              },
              isMenuOpen ? "Cerrar menú" : "Menú",
            )
          : null,
        React.createElement(
          "nav",
          {
            "aria-label": "Secciones principales",
            id: isMobile ? "mobile-navigation" : undefined,
            style: {
              ...webStyles.nav,
              ...(isHeaderCompact ? webStyles.navCompact : null),
              ...(isMobile ? webStyles.navMobile : null),
              ...(isMobile && !isMenuOpen ? webStyles.navMobileClosed : null),
            },
          },
          navItems.map((item) => (
            React.createElement(
              "a",
              {
                key: item.key,
                href: `#section-${item.key}`,
                onClick: (event: any) => {
                  event.preventDefault();
                  scrollToSection(item.key);
                },
                style: {
                  ...webStyles.navLink,
                  ...(isHeaderCompact ? webStyles.navLinkCompact : null),
                  ...(isMobile ? webStyles.navLinkMobileMenu : null),
                  ...(activeSection === item.key ? webStyles.navLinkActive : null),
                },
              },
              item.label,
            )
          )),
        ),
        React.createElement(
          "a",
          {
            href: "#section-contact",
            onClick: (event: any) => {
              event.preventDefault();
              scrollToSection("contact");
            },
            style: {
              ...webStyles.contactLink,
              ...(isHeaderCompact ? webStyles.contactLinkCompact : null),
              ...(isMobile && !isMenuOpen ? webStyles.contactLinkHidden : null),
            },
          },
          "WhatsApp",
        ),
      );
    }

    return (
      <View style={[styles.navbar, isMobile && styles.navbarMobile]}>
        <Pressable onPress={() => scrollToSection("home")} style={styles.brand}>
          <Text style={styles.logo}>Guillermina Lara Anguiano</Text>
          <Text style={styles.logoSub}>Psicóloga familiar y adicciones</Text>
        </Pressable>

        <View style={[styles.navActions, isMobile && styles.navActionsMobile]}>
          {navItems.map((item) => (
            <Text
              key={item.key}
              onPress={() => scrollToSection(item.key)}
              style={[
                styles.navText,
                activeSection === item.key && styles.navLinkActive,
                activeSection === item.key && styles.navTextActive,
              ]}
            >
              {item.label}
            </Text>
          ))}
          <WhatsAppButton label="WhatsApp" style={styles.navButton} />
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.safeArea, Platform.OS === "web" ? webStyles.safeAreaWeb : null]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      {Platform.OS === "web"
        ? React.createElement(
            "div",
            {
              "aria-hidden": true,
              style: webStyles.fixedPageBackdrop,
            },
          )
        : null}

      <Animated.ScrollView
        ref={scrollRef}
        style={[styles.scroll, Platform.OS === "web" ? webStyles.smoothScroller : null]}
        contentContainerStyle={[
          styles.content,
          Platform.OS === "web" ? { paddingBottom: Math.max(spacing.xl, height * 0.45) } : null,
        ]}
        decelerationRate="normal"
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
      >
        {renderHeader()}

        <AnimatedSection
          nativeID="section-home"
          onLayout={registerSection("home")}
          scrollY={scrollY}
          viewportHeight={height}
          style={Platform.OS === "web" ? webStyles.sectionAnchor : undefined}
        >
          <HeroSection onSpecialtiesPress={() => scrollToSection("specialties")} />
        </AnimatedSection>

        <AnimatedSection
          delay={120}
          nativeID="section-stories"
          onLayout={registerSection("stories")}
          scrollY={scrollY}
          viewportHeight={height}
          style={Platform.OS === "web" ? webStyles.sectionAnchor : undefined}
        >
          <ImageSlider />
        </AnimatedSection>

        <AnimatedSection
          delay={180}
          nativeID="section-specialties"
          onLayout={registerSection("specialties")}
          scrollY={scrollY}
          viewportHeight={height}
          style={Platform.OS === "web" ? webStyles.sectionAnchor : undefined}
        >
          <SpecialtiesSection />
        </AnimatedSection>

        <AnimatedSection
          delay={220}
          nativeID="section-about"
          onLayout={registerSection("about")}
          scrollY={scrollY}
          viewportHeight={height}
          style={Platform.OS === "web" ? webStyles.sectionAnchor : undefined}
        >
          <AboutSection />
        </AnimatedSection>

        <AnimatedSection
          delay={260}
          nativeID="section-method"
          onLayout={registerSection("method")}
          scrollY={scrollY}
          viewportHeight={height}
          style={Platform.OS === "web" ? webStyles.sectionAnchor : undefined}
        >
          <MethodSection />
        </AnimatedSection>

        <AnimatedSection
          delay={300}
          nativeID="section-benefits"
          onLayout={registerSection("benefits")}
          scrollY={scrollY}
          viewportHeight={height}
          style={Platform.OS === "web" ? webStyles.sectionAnchor : undefined}
        >
          <BenefitsSection />
        </AnimatedSection>

        <AnimatedSection
          delay={340}
          nativeID="section-trust"
          onLayout={registerSection("trust")}
          scrollY={scrollY}
          viewportHeight={height}
          style={Platform.OS === "web" ? webStyles.sectionAnchor : undefined}
        >
          <ConfidentialitySection />
        </AnimatedSection>

        <AnimatedSection
          delay={380}
          nativeID="section-contact"
          onLayout={registerSection("contact")}
          scrollY={scrollY}
          viewportHeight={height}
          style={Platform.OS === "web" ? webStyles.sectionAnchor : undefined}
        >
          <FinalCTA />
        </AnimatedSection>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © {new Date().getFullYear()} Psic. Guillermina Lara Anguiano.
            Atención psicológica profesional y confidencial.
          </Text>
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: spacing.xl,
  },
  navbar: {
    width: "100%",
    maxWidth: 1180,
    alignSelf: "center",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.lg,
    flexWrap: "wrap",
    backgroundColor: colors.background,
  },
  navbarMobile: {
    paddingHorizontal: spacing.md,
  },
  brand: {
    gap: 2,
  },
  logo: {
    color: colors.primaryDark,
    fontFamily: typography.heading,
    fontSize: 24,
    fontWeight: "400",
  },
  logoSub: {
    color: colors.textMuted,
    fontFamily: typography.body,
    fontSize: 16,
    fontStyle: "italic",
    fontWeight: "400",
    marginTop: 2,
  },
  navActions: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    columnGap: spacing.md,
    rowGap: spacing.sm,
    flexWrap: "wrap",
  },
  navActionsMobile: {
    flex: 0,
    justifyContent: "flex-start",
  },
  navText: {
    color: colors.textMuted,
    fontFamily: typography.body,
    fontSize: 17,
    fontStyle: "italic",
    fontWeight: "400",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "transparent",
    display: Platform.OS === "web" ? "flex" : "none",
  },
  navLinkActive: {
    borderBottomColor: colors.secondary,
  },
  navTextActive: {
    color: colors.primaryDark,
  },
  navButton: {
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    alignItems: "center",
  },
  footerText: {
    color: colors.textMuted,
    fontFamily: typography.body,
    fontSize: 16,
    fontStyle: "italic",
    fontWeight: "400",
    textAlign: "center",
  },
});

const webStyles: Record<string, any> = {
  safeAreaWeb: {
    backgroundColor: "transparent",
    position: "relative",
  },
  fixedPageBackdrop: {
    backgroundColor: "#FFFFFF",
    backgroundImage: [
      "linear-gradient(115deg, rgba(29, 78, 137, 0.06) 0 1px, transparent 1px 34px)",
      "linear-gradient(25deg, rgba(110, 143, 178, 0.045) 0 1px, transparent 1px 42px)",
      "linear-gradient(180deg, rgba(247, 250, 252, 0.96), rgba(234, 241, 248, 0.78))",
    ].join(", "),
    backgroundPosition: "center",
    backgroundSize: "58px 58px, 72px 72px, 100% 100%",
    filter: "blur(0.45px)",
    inset: "-12px",
    pointerEvents: "none",
    position: "fixed",
    transform: "translateZ(0)",
    zIndex: 0,
  },
  smoothScroller: {
    backgroundColor: "transparent",
    overscrollBehaviorY: "contain",
    position: "relative",
    WebkitOverflowScrolling: "touch",
    zIndex: 1,
  },
  sectionAnchor: {
    scrollMarginTop: 92,
  },
  header: {
    alignItems: "center",
    alignSelf: "center",
    backgroundColor: colors.background,
    borderBottom: `1px solid ${colors.border}`,
    boxSizing: "border-box",
    columnGap: 16,
    display: "grid",
    gridTemplateColumns: "minmax(220px, auto) minmax(0, 1fr) auto",
    maxWidth: 1180,
    padding: "18px 24px 12px",
    position: "sticky",
    rowGap: 12,
    top: 0,
    transition: "background-color 220ms ease, box-shadow 220ms ease, backdrop-filter 220ms ease",
    width: "100%",
    zIndex: 20,
  },
  headerScrolled: {
    backgroundColor: "rgba(247, 250, 252, 0.78)",
    backdropFilter: "blur(18px)",
    WebkitBackdropFilter: "blur(18px)",
    boxShadow: "0 14px 34px rgba(16, 35, 63, 0.12)",
  },
  headerCompact: {
    alignItems: "stretch",
    gridTemplateAreas: '"brand contact" "nav nav"',
    gridTemplateColumns: "1fr auto",
    padding: "16px 24px 14px",
  },
  brand: {
    color: colors.primaryDark,
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    textDecoration: "none",
  },
  brandCompact: {
    gridArea: "brand",
    width: "100%",
  },
  logo: {
    color: colors.primaryDark,
    fontFamily: typography.heading,
    fontSize: 23,
    fontWeight: 400,
    lineHeight: "26px",
  },
  logoCompact: {
    fontSize: 22,
    lineHeight: "25px",
  },
  logoSub: {
    color: colors.textMuted,
    fontFamily: typography.body,
    fontSize: 14,
    fontStyle: "italic",
    fontWeight: 400,
    lineHeight: "22px",
  },
  nav: {
    alignItems: "center",
    display: "flex",
    flexWrap: "wrap",
    gap: "8px 20px",
    justifyContent: "flex-end",
    minWidth: 0,
    overflow: "visible",
  },
  navCompact: {
    display: "grid",
    gap: "8px 22px",
    gridArea: "nav",
    gridTemplateColumns: "repeat(4, max-content)",
    justifyContent: "start",
    overflow: "visible",
    width: "100%",
  },
  navMobile: {
    borderTop: `1px solid ${colors.border}`,
    gap: 0,
    gridTemplateColumns: "1fr",
    paddingTop: 8,
  },
  navMobileClosed: {
    display: "none",
  },
  navLink: {
    borderBottom: "1px solid transparent",
    color: colors.textMuted,
    cursor: "pointer",
    fontFamily: typography.body,
    fontSize: 15,
    fontStyle: "italic",
    fontWeight: 400,
    lineHeight: "24px",
    minWidth: "max-content",
    overflow: "visible",
    padding: "6px 0",
    textDecoration: "none",
    whiteSpace: "nowrap",
  },
  navLinkCompact: {
    fontSize: 15,
    textAlign: "left",
  },
  navLinkMobileMenu: {
    borderBottom: `1px solid ${colors.border}`,
    padding: "12px 0",
    whiteSpace: "normal",
  },
  navLinkActive: {
    borderBottom: `1px solid ${colors.secondary}`,
    color: colors.primaryDark,
  },
  contactLink: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    boxSizing: "border-box",
    color: "#FFFFFF",
    cursor: "pointer",
    flexShrink: 0,
    fontFamily: typography.body,
    fontSize: 15,
    fontStyle: "italic",
    fontWeight: 400,
    lineHeight: "22px",
    maxWidth: "100%",
    padding: "10px 16px",
    textAlign: "center",
    textDecoration: "none",
    whiteSpace: "nowrap",
  },
  contactLinkCompact: {
    display: "block",
    gridArea: "contact",
    justifySelf: "end",
    width: "auto",
  },
  contactLinkHidden: {
    display: "none",
  },
  menuButton: {
    alignSelf: "center",
    background: "transparent",
    border: `1px solid ${colors.border}`,
    borderRadius: 8,
    color: colors.primaryDark,
    cursor: "pointer",
    fontFamily: typography.body,
    fontSize: 16,
    fontStyle: "italic",
    fontWeight: 400,
    lineHeight: "22px",
    padding: "9px 14px",
  },
};

