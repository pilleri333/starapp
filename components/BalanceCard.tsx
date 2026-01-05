import { StitchColors, StitchRadius, StitchTypography } from '@/constants/StitchTheme';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View, useColorScheme } from 'react-native';

interface BalanceCardProps {
    balance: number;
}

export function BalanceCard({ balance }: BalanceCardProps) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const colors = isDark ? StitchColors.dark : StitchColors.light;

    // Design uses primary color background for this card
    const cardBg = colors.primaryLog || colors.primary;

    return (
        <View style={[styles.container, { backgroundColor: cardBg }]}>
            {/* Decorative Glows (simulated with absolute views) */}
            <View style={[styles.glowBlob, styles.glowTopRight]} />
            <View style={[styles.glowBlob, styles.glowBottomLeft]} />

            <View style={styles.content}>
                <Text style={styles.label}>KÄYTETTÄVISSÄ</Text>
                <View style={styles.balanceRow}>
                    <MaterialIcons name="star" size={48} color={colors.starYellow} />
                    <Text style={styles.balanceText}>{balance.toLocaleString()}</Text>
                </View>
                <Text style={styles.subText}>Ansaitse lisää liikkumalla!</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        borderRadius: StitchRadius.xl,
        padding: 24,
        overflow: 'hidden', // Clip the glows
        position: 'relative',
        minHeight: 180,
        justifyContent: 'center',
        // Shadow
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 8,
    },
    glowBlob: {
        position: 'absolute',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 999, // circle
    },
    glowTopRight: {
        width: 128,
        height: 128,
        top: -32,
        right: -32,
    },
    glowBottomLeft: {
        width: 96,
        height: 96,
        bottom: -32,
        left: -32,
    },
    content: {
        alignItems: 'center',
        zIndex: 10,
        gap: 8,
    },
    label: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
        fontWeight: '500',
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
    balanceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    balanceText: {
        color: '#ffffff',
        fontFamily: StitchTypography.fontFamily,
        fontSize: 48,
        fontWeight: '700',
        lineHeight: 56,
    },
    subText: {
        color: 'rgba(255, 255, 255, 0.9)',
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
    },
});
