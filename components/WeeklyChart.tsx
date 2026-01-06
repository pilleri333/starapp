import { StitchColors, StitchRadius, StitchTypography } from '@/constants/StitchTheme';
import React from 'react';
import { StyleSheet, Text, View, useColorScheme } from 'react-native';

const DAYS = ['Ma', 'Ti', 'Ke', 'To', 'Pe', 'La', 'Su'];

interface WeeklyChartProps {
    completed: number;
    total: number;
    change: number; // e.g., +1
    data: number[]; // Array of 7 numbers (0-100 placeholder or raw counts)
}

export function WeeklyChart({ completed, total, change, data }: WeeklyChartProps) {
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
                    // Normalize data for visualization if needed, or assume data is 0-100
                    // For now, let's assume raw counts and cap at 100% simply or map 
                    // a max value. Let's assume input is 0-100 relative height or calculate it.
                    // Simple approach: max val in data -> 100%.
                    const max = Math.max(...data, 1); // avoid /0
                    const val = data[index] || 0;
                    const percentage = Math.round((val / max) * 100);
                    const height = `${Math.max(percentage, 10)}%` as const; // Min 10% for visibility

                    const isToday = new Date().getDay() === (index + 1) % 7; // 0=Sun, 1=Mon... index 0=Mon
                    const isActive = val > 0;

                    return (
                        <View key={index} style={styles.barColumn}>
                            <View style={{ flex: 1, justifyContent: 'flex-end', width: '100%', alignItems: 'center' }}>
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
                            </View>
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
