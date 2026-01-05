import { StitchColors, StitchRadius, StitchTypography } from '@/constants/StitchTheme';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, useColorScheme } from 'react-native';

export type RewardTheme = 'orange' | 'purple' | 'blue' | 'red';

interface RewardCardProps {
    title: string;
    subtitle: string;
    stars: number;
    theme: RewardTheme;
    isRedeemed?: boolean;
    onPress?: () => void;
}

export function RewardCard({
    title,
    subtitle,
    stars,
    theme,
    isRedeemed,
    onPress,
}: RewardCardProps) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const colors = isDark ? StitchColors.dark : StitchColors.light;

    // Resolve theme specific colors
    const themeColors = {
        bg: colors[`${theme}Light` as keyof typeof colors] as string,
        text: colors[theme as keyof typeof colors] as string,
    };

    const containerOpacity = isRedeemed ? 0.6 : 1;
    const textDecoration = isRedeemed ? 'line-through' : 'none';

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={`${title}, ${subtitle}, ${stars} stars`}
            accessibilityState={{ disabled: isRedeemed }}
            style={[
                styles.container,
                {
                    backgroundColor: colors.surface,
                    shadowColor: colors.text,
                    opacity: containerOpacity,
                },
            ]}
        >
            <View style={styles.leftContent}>
                {/* Text Info */}
                <View style={styles.textContainer}>
                    <Text
                        numberOfLines={1}
                        style={[
                            styles.title,
                            { color: isRedeemed ? colors.textSecondary : colors.text, textDecorationLine: textDecoration }
                        ]}
                    >
                        {title}
                    </Text>
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
                </View>
            </View>

            {/* Star Price Pill */}
            <View style={[styles.priceTag, { backgroundColor: isDark ? '#252b3b' : '#f0f2f4' }]}>
                <Text style={[styles.priceText, { color: colors.text }]}>{stars}</Text>
                <MaterialIcons name="star" size={18} color={colors.starYellow} />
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
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: StitchRadius.full,
        justifyContent: 'center',
        alignItems: 'center',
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
