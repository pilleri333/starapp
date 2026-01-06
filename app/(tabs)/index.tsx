import { WeeklyChart } from '@/components/WeeklyChart';
import { WorkoutCard } from '@/components/WorkoutCard';
import { StitchColors, StitchRadius, StitchSpacing, StitchTypography } from '@/constants/StitchTheme';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TrainingLogScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const colors = isDark ? StitchColors.dark : StitchColors.light;

    // Use specific primary for this screen
    const primaryColor = colors.primaryLog || colors.primary;
    const accentYellow = colors.accentYellowAlt || colors.accentYellow;

    return (
        <>
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <SafeAreaView style={{ flex: 1 }}>
                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Star Balance Card */}
                        <View style={styles.section}>
                            <View style={[styles.balanceCard, { backgroundColor: primaryColor, shadowColor: primaryColor }]}>
                                <View style={styles.balanceInfo}>
                                    <Text style={styles.balanceLabel}>Ansaitut tähdet</Text>
                                    <View style={styles.balanceValueContainer}>
                                        <Text style={styles.balanceValue}>900</Text>
                                        <MaterialIcons name="star" size={42} color={colors.starYellow} />
                                    </View>
                                    <Text style={styles.balanceSubtext}>100 tähteä vielä pääpalkintoon</Text>
                                </View>
                                <TouchableOpacity
                                    style={styles.redeemButton}
                                    accessibilityRole="button"
                                    accessibilityLabel="Redeem Rewards"
                                >
                                    <Text style={styles.redeemText}>Lunasta palkinto</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Weekly Goal Chart */}
                        <View style={styles.section}>
                            <WeeklyChart completed={3} total={10} change={1} />
                        </View>

                        {/* Recent Workouts */}
                        <View style={styles.listSection}>
                            <View style={[styles.sectionHeader, { paddingHorizontal: 4 }]}>
                                <Text style={[styles.sectionTitle, { color: colors.text }]}>Tehdyt harjoitukset</Text>
                                <TouchableOpacity>
                                    <Text style={[styles.viewAll, { color: primaryColor }]}>Katso kaikki</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={[styles.cardList, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                                <WorkoutCard
                                    title="Kävely"
                                    date="Today"
                                    duration="45 mins"
                                    stars={3}
                                />
                                <WorkoutCard
                                    title="Gym Session"
                                    date="Yesterday"
                                    duration="60 mins"
                                    stars={4}
                                />
                                <WorkoutCard
                                    title="Swimming"
                                    date="Mon, 14 Feb"
                                    duration="30 mins"
                                    stars={5}
                                />
                            </View>
                        </View>

                        <View style={{ height: 100 }} />
                    </ScrollView>

                    {/* Floating Action Button Container */}
                    <View style={[styles.fabContainer, { backgroundColor: 'transparent' }]}>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            style={[styles.fab, { backgroundColor: primaryColor, shadowColor: primaryColor }]}
                            accessibilityRole="button"
                            accessibilityLabel="Log New Workout"
                        >
                            <Text style={styles.fabText}>Log New Workout</Text>
                        </TouchableOpacity>
                    </View>

                </SafeAreaView>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: StitchSpacing.lg,
        paddingVertical: StitchSpacing.md,
        borderBottomWidth: 1,
        zIndex: 10,
    },
    profileContainer: {
        width: 40,
        height: 40,
        borderRadius: StitchRadius.full,
        overflow: 'hidden',
        backgroundColor: '#374151',
    },
    profileImage: {
        width: '100%',
        height: '100%',
    },
    headerTitle: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.lg,
        fontWeight: '700',
        textAlign: 'center',
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 24,
        marginTop: StitchSpacing.xxl,
    },
    section: {
        paddingHorizontal: StitchSpacing.lg,
        paddingTop: StitchSpacing.lg,
    },
    balanceCard: {
        borderRadius: StitchRadius.xl,
        padding: StitchSpacing.xxl, // p-6
        alignItems: 'center',
        justifyContent: 'center',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 8,
        gap: 16,
    },
    balanceInfo: {
        alignItems: 'center',
        gap: 8,
    },
    balanceLabel: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
        fontWeight: '500',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    balanceValue: {
        color: '#ffffff',
        fontFamily: StitchTypography.fontFamily,
        fontSize: 48, // text-5xl
        fontWeight: '700',
        lineHeight: 48,
    },
    balanceSubtext: {
        color: 'rgba(255, 255, 255, 0.9)',
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
    },
    redeemButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: StitchRadius.lg,
        paddingVertical: 8,
        paddingHorizontal: 24,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    redeemText: {
        color: '#ffffff',
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
        fontWeight: '700',
    },
    listSection: {
        paddingHorizontal: StitchSpacing.lg,
        paddingTop: StitchSpacing.xl,
        gap: 16,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    sectionTitle: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.xl,
        fontWeight: '700',
    },
    viewAll: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
        fontWeight: '700',
    },
    cardList: {
        borderRadius: StitchRadius.lg,
        borderWidth: 1,
        overflow: 'hidden',
    },
    fabContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: StitchSpacing.lg,
        // paddingBottom handled solely by margin/safe area usually, simplified here
        alignItems: 'center',
        justifyContent: 'center',
    },
    fab: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 48,
        borderRadius: StitchRadius.lg,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
        width: '100%',
    },
    fabText: {
        color: '#ffffff',
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.base,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    balanceValueContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
});
