import { StitchColors, StitchSpacing, StitchTypography } from '@/constants/StitchTheme';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, useColorScheme } from 'react-native';

interface WorkoutCardProps {
    title: string;
    date: string;
    duration: string;
    stars: number;
    onPress?: () => void;
}

export function WorkoutCard({ title, date, duration, stars, onPress }: WorkoutCardProps) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    // Use 'dark' palette preference for this screen as it seems to be a dark-themed design
    // but respecting system preference is generally better. 
    // However, the design is explicitly dark. Let's try to adapt, but if the user is in light mode,
    // we should perhaps provide a light version. For now, I'll stick to system theme
    // but using the new specific colors where appropriate.
    const colors = isDark ? StitchColors.dark : StitchColors.light;

    // Design uses slightly different primary for this screen
    const primaryColor = colors.primaryLog || colors.primary;

    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={`${title}, ${date}, ${duration}, plus ${stars} stars`}
            style={[styles.container, { borderBottomColor: colors.border }]}
        >
            <View style={styles.content}>
                <View style={styles.textGroup}>
                    <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                        {date} • {duration}
                    </Text>
                </View>
                <Text style={[styles.stars, { color: primaryColor }]}>+{stars} stars</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: StitchSpacing.lg,
        // Add hover effect logic if needed, but native handle touch opacity
    },
    content: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    textGroup: {
        gap: 4,
    },
    title: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.base,
        fontWeight: '700',
    },
    subtitle: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
        fontWeight: '400',
    },
    stars: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
        fontWeight: '700',
    },
});
