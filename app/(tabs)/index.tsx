import { WeeklyChart } from '@/components/WeeklyChart';
import { WorkoutCard } from '@/components/WorkoutCard';
import { StitchColors, StitchRadius, StitchSpacing, StitchTypography } from '@/constants/StitchTheme';
import { getHistory, getUserStars, HistoryEntry } from '@/services/database';
import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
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

    const [currentStars, setCurrentStars] = useState(0);
    const [recentWorkouts, setRecentWorkouts] = useState<HistoryEntry[]>([]);
    const [weeklyStats, setWeeklyStats] = useState({
        completed: 0,
        total: 10, // Hardcoded goal for now
        change: 0,
        chartData: [0, 0, 0, 0, 0, 0, 0]
    });

    useFocusEffect(
        useCallback(() => {
            loadDashboardData();
        }, [])
    );

    const loadDashboardData = async () => {
        try {
            const [stars, history] = await Promise.all([
                getUserStars(),
                getHistory()
            ]);
            setCurrentStars(stars);
            processHistory(history);
        } catch (e) {
            console.error(e);
        }
    };

    const processHistory = (history: HistoryEntry[]) => {
        // 1. Recent Workouts (Top 3 EARN events)
        const recent = history.filter(h => h.type === 'EARN').slice(0, 3);
        setRecentWorkouts(recent);

        // 2. Weekly Stats
        const now = new Date();
        const startOfWeek = getStartOfWeek(now);
        const startOfPrevWeek = new Date(startOfWeek);
        startOfPrevWeek.setDate(startOfWeek.getDate() - 7);

        let currentWeekCount = 0;
        let prevWeekCount = 0;
        const chartData = [0, 0, 0, 0, 0, 0, 0]; // Mon-Sun

        history.forEach(entry => {
            if (entry.type !== 'EARN') return;
            const entryDate = new Date(entry.date);

            if (entryDate >= startOfWeek) {
                currentWeekCount++;
                // Map day to 0-6 (Mon-Sun). getDay(): 0=Sun, 1=Mon...
                let dayIndex = entryDate.getDay() - 1;
                if (dayIndex < 0) dayIndex = 6; // Sunday is 6
                chartData[dayIndex]++;
            } else if (entryDate >= startOfPrevWeek && entryDate < startOfWeek) {
                prevWeekCount++;
            }
        });

        setWeeklyStats({
            completed: currentWeekCount,
            total: 10,
            change: currentWeekCount - prevWeekCount,
            chartData
        });
    };

    const getStartOfWeek = (d: Date) => {
        const date = new Date(d);
        const day = date.getDay();
        const diff = date.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is sunday
        date.setDate(diff);
        date.setHours(0, 0, 0, 0);
        return date;
    };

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
                                        <Text style={styles.balanceValue}>{currentStars}</Text>
                                        <MaterialIcons name="star" size={42} color={colors.starYellow} />
                                    </View>
                                </View>
                            </View>
                        </View>

                        {/* Weekly Goal Chart */}
                        <View style={styles.section}>
                            <WeeklyChart
                                completed={weeklyStats.completed}
                                total={weeklyStats.total}
                                change={weeklyStats.change}
                                data={weeklyStats.chartData}
                            />
                        </View>

                        {/* Recent Workouts */}
                        <View style={styles.listSection}>
                            <View style={[styles.sectionHeader, { paddingHorizontal: 4 }]}>
                                <Text style={[styles.sectionTitle, { color: colors.text }]}>Tehdyt harjoitukset</Text>
                                <TouchableOpacity onPress={() => router.push('/history')}>
                                    <Text style={[styles.viewAll, { color: primaryColor }]}>Historia</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={[styles.cardList, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                                {recentWorkouts.map((workout) => (
                                    <WorkoutCard
                                        key={workout.id}
                                        title={workout.description.replace('Harjoitus: ', '')}
                                        date={new Date(workout.date).toLocaleDateString()}
                                        duration={`${workout.amount} tähteä`} // Reusing duration slot for stars context or modify card
                                        stars={workout.amount}
                                    />
                                ))}
                                {recentWorkouts.length === 0 && (
                                    <Text style={{ padding: 16, textAlign: 'center', color: colors.textSecondary }}>
                                        Ei viimeaikaista toimintaa.
                                    </Text>
                                )}
                            </View>
                        </View>

                        <View style={{ height: 100 }} />
                    </ScrollView>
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
