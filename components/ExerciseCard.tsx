import { StitchColors, StitchRadius, StitchSpacing, StitchTypography } from '@/constants/StitchTheme';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';

interface ExerciseCardProps {
    title: string;
    tag: string;
    requirement: string;
    stars: number;
    onPress?: () => void;
    onMenuPress?: () => void;
}

export function ExerciseCard({
    title,
    tag,
    requirement,
    stars,
    onPress,
    onMenuPress,
}: ExerciseCardProps) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const colors = isDark ? StitchColors.dark : StitchColors.light;

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={`${title} harjoitus. Vaatimus: ${requirement}. Palkinto: ${stars} tähti.`}
            style={[
                styles.card,
                {
                    backgroundColor: colors.surface,
                    shadowColor: colors.text,
                },
            ]}
        >
            <View style={styles.header}>
                <View style={styles.leftContent}>
                    {/* Texts */}
                    <View style={styles.textContainer}>
                        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
                        <View style={[styles.tagContainer, { backgroundColor: isDark ? '#1f2937' : '#f3f4f6' }]}>
                            <Text style={[styles.tagText, { color: colors.textSecondary }]}>{tag}</Text>
                        </View>
                    </View>
                </View>

                {/* Menu Button */}
                <TouchableOpacity onPress={onMenuPress} style={styles.menuButton}>
                    <MaterialIcons name="more-vert" size={20} color={isDark ? '#e5e7eb' : '#9ca3af'} />
                </TouchableOpacity>
            </View>

            {/* Footer / Rule */}
            <View style={[styles.footer, { borderTopColor: colors.border }]}>
                <Text style={[styles.footerLabel, { color: colors.textSecondary }]}>Vaatimus</Text>
                <View style={[styles.badge, { backgroundColor: colors.badgeBackground }]}>
                    <Text style={[styles.badgeText, { color: colors.text }]}>{requirement}</Text>
                    <Text style={[styles.equals, { color: '#9ca3af' }]}>=</Text>
                    <View style={styles.starsContainer}>
                        <Text style={[styles.starCount, { color: colors.text }]}>{stars}</Text>
                        <MaterialIcons name="star" size={18} color={colors.accentYellow} />
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: StitchRadius.lg,
        padding: StitchSpacing.lg,
        marginBottom: StitchSpacing.md,
        // Shadow for iOS
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        // Elevation for Android
        elevation: 2,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    leftContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: StitchRadius.xl,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: StitchSpacing.lg,
    },
    textContainer: {
        flexDirection: 'column',
        justifyContent: 'center',
    },
    title: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.base,
        fontWeight: '600',
        marginBottom: 2,
    },
    tagContainer: {
        alignSelf: 'flex-start',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: StitchRadius.md,
    },
    tagText: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.xs,
        fontWeight: '500',
    },
    menuButton: {
        padding: StitchSpacing.sm,
    },
    footer: {
        marginTop: StitchSpacing.lg,
        paddingTop: StitchSpacing.md,
        borderTopWidth: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    footerLabel: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: StitchSpacing.md,
        paddingVertical: 4,
        borderRadius: StitchRadius.full,
        gap: 8,
    },
    badgeText: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
        fontWeight: '600',
    },
    equals: {
        fontSize: StitchTypography.sizes.xs,
    },
    starsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    starCount: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
        fontWeight: '700',
    },
});
