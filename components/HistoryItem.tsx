import { StitchColors, StitchRadius, StitchTypography } from '@/constants/StitchTheme';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View, useColorScheme } from 'react-native';

interface HistoryItemProps {
    title: string;
    date: string;
    amount: number;
}

export function HistoryItem({ title, date, amount }: HistoryItemProps) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const colors = isDark ? StitchColors.dark : StitchColors.light;

    const isPositive = amount > 0;
    const amountColor = isPositive ? '#4ade80' : colors.text; // Green or default text color
    const amountPrefix = isPositive ? '+' : '';

    return (
        <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.leftContent}>
                <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
                <Text style={[styles.date, { color: colors.textSecondary }]}>{date}</Text>
            </View>
            <View style={styles.rightContent}>
                <Text style={[styles.amount, { color: amountColor }]}>
                    {amountPrefix}{amount}
                </Text>
                <MaterialIcons name="star" size={16} color={colors.starYellow} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: StitchRadius.lg,
        borderWidth: 1,
        marginBottom: 8,
    },
    leftContent: {
        flexDirection: 'column',
        gap: 2,
    },
    rightContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    title: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
        fontWeight: '700',
    },
    date: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.xs,
    },
    amount: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
        fontWeight: '700',
    },
});
