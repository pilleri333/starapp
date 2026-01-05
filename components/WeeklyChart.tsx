import { StitchColors, StitchRadius, StitchTypography } from '@/constants/StitchTheme';
import React from 'react';
import { StyleSheet, Text, View, useColorScheme } from 'react-native';

const DAYS = ['Ma', 'Ti', 'Ke', 'To', 'Pe', 'La', 'Su'];
const DATA = [40, 30, 85, 60, 45, 20, 10]; // Mock percentages based on visual

interface WeeklyChartProps {
    completed: number;
    total: number;
    change: number; // e.g., +1
}

export function WeeklyChart({ completed, total, change }: WeeklyChartProps) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const colors = isDark ? StitchColors.dark : StitchColors.light;
    const primaryColor = colors.primaryLog || colors.primary;

    return (
        <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={[styles.title, { color: colors.text }]}>Viikon tavoitteet</Text>
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                        {completed}/{total} harjoitusta viikossa
                    </Text>
                </View>
                <Text style={[styles.change, { color: '#4ade80' }]}>+{change} vs edellinen viikko</Text>
            </View>

            {/* Chart */}
            <View style={styles.chartContainer}>
                {DAYS.map((day, index) => {
                    const height = `${DATA[index]}%` as const;
                    const isActive = index >= 2 && index <= 4; // Mock active state for W, T, F

                    return (
                        <View key={index} style={styles.barColumn}>
                            <View
                                style={[
                                    styles.bar,
                                    {
                                        height,
                                        backgroundColor: isActive ? primaryColor : (isDark ? '#374151' : '#e5e7eb'),
                                        shadowColor: isActive ? primaryColor : 'transparent',
                                        shadowOpacity: isActive ? 0.3 : 0,
                                        shadowRadius: 10,
                                    }
                                ]}
                            />
                            <Text style={[
                                styles.dayLabel,
                                {
                                    color: isActive ? colors.text : colors.textSecondary,
                                    fontWeight: isActive ? '700' : '700'
                                }
                            ]}>
                                {day}
                            </Text>
                        </View>
                    );
                })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        borderRadius: StitchRadius.xl,
        padding: 20,
        borderWidth: 1,
        // shadow logic
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    title: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.base,
        fontWeight: '700',
        marginBottom: 2,
    },
    subtitle: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.xs,
        fontWeight: '500',
    },
    change: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.xs,
        fontWeight: '700',
    },
    chartContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        height: 128, // h-32
        paddingHorizontal: 8,
    },
    barColumn: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        height: '100%',
        gap: 8,
        width: 24,
    },
    bar: {
        width: 8,
        borderRadius: StitchRadius.full,
        minHeight: 8, // Ensure visibility
    },
    dayLabel: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: 11,
    },
});
