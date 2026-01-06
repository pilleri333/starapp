import { StitchColors, StitchRadius, StitchTypography } from '@/constants/StitchTheme';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';

interface ExerciseCardProps {
    title: string;
    tag: string;
    requirement: string;
    stars: number;
    onPress?: () => void;
    onLongPress?: () => void;
}

export function ExerciseCard({
    title,
    tag,
    requirement,
    stars,
    onPress,
    onLongPress,
}: ExerciseCardProps) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const colors = isDark ? StitchColors.dark : StitchColors.light;

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={onPress}
            onLongPress={onLongPress}
            accessibilityRole="button"
            accessibilityLabel={`${title} harjoitus. Vaatimus: ${requirement}. Palkinto: ${stars} tähti.`}
            style={[
                styles.container,
                {
                    backgroundColor: colors.surface,
                    shadowColor: colors.text,
                },
            ]}
        >
            <View style={styles.leftContent}>
                <View style={styles.textContainer}>
                    <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{requirement}</Text>
                </View>
            </View>

            {/* Star Price Pill */}
            <View style={[styles.priceTag, { backgroundColor: isDark ? '#252b3b' : '#f0f2f4' }]}>
                <Text style={[styles.priceText, { color: colors.text }]}>{stars}</Text>
                <MaterialIcons name="star" size={18} color={colors.accentYellow} />
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: StitchRadius.lg,
        marginBottom: 12,
        // Shadow
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    leftContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        flex: 1,
    },
    textContainer: {
        flexDirection: 'column',
        flex: 1,
        paddingRight: 8,
    },
    title: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.base,
        fontWeight: '600',
    },
    subtitle: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.xs,
        marginTop: 2,
    },
    priceTag: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: StitchRadius.full,
    },
    priceText: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
        fontWeight: '700',
    },
});
