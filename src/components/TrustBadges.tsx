import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { trustBadges } from "../data/content";
import { colors, radius, spacing, typography } from "../theme/theme";

export function TrustBadges() {
    return (
        <View style={styles.container}>
            {trustBadges.map((badge) => (
                <View key={badge} style={styles.badge}>
                    <Text style={styles.badgeText}>{badge}</Text>
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: spacing.sm,
    },
    badge: {
        backgroundColor: colors.surfaceWarm,
        borderColor: colors.border,
        borderWidth: 1,
        paddingVertical: 9,
        paddingHorizontal: 14,
        borderRadius: radius.pill,
    },
    badgeText: {
        color: colors.primaryDark,
        fontFamily: typography.body,
        fontSize: 14,
        fontStyle: "italic",
        fontWeight: "400",
    },
});
