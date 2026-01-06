import { RewardCard } from '@/components/RewardCard';
import { StitchColors, StitchRadius, StitchSpacing, StitchTypography } from '@/constants/StitchTheme';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RewardsScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const colors = isDark ? StitchColors.dark : StitchColors.light;

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <SafeAreaView style={{ flex: 1 }}>
                    <ScrollView contentContainerStyle={styles.scrollContent}>
                        {/* Summary Card */}
                        <LinearGradient
                            colors={['#135bec', '#4a82f6']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.summaryCard}
                        >
                            <View style={styles.summaryContent}>
                                <Text style={styles.summaryLabel}>Käytettävissä olevat tähdet</Text>
                                <View style={styles.starsRow}>
                                    <Text style={styles.starCount}>124</Text>
                                    <MaterialIcons name="star" size={32} color={colors.starYellow} />
                                </View>
                            </View>
                            {/* Decorative Icon */}
                            <View style={styles.decorativeIcon}>
                                <MaterialIcons name="fastfood" size={64} color="rgba(255,255,255,0.2)" />
                            </View>
                        </LinearGradient>

                        {/* List Header */}
                        <View style={styles.listHeader}>
                            <Text style={[styles.listTitle, { color: colors.text }]}>Lunasta herkkuja</Text>
                            <TouchableOpacity>
                                <Text style={[styles.editButton, { color: colors.primary }]}>Muokkaa</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Rewards List */}
                        <View style={styles.listContainer}>
                            <RewardCard
                                title="Sipsipussi pieni"
                                subtitle="Lisätty 2 pv sitten"
                                stars={4}
                                theme="orange"
                            />
                            <RewardCard
                                title="Jäätelö"
                                subtitle="Puoli litraa"
                                stars={4}
                                theme="purple"
                            />
                            <RewardCard
                                title="Muffinssi"
                                subtitle="2 kpl"
                                stars={1}
                                theme="orange"
                            />
                            <RewardCard
                                title="Keksipaketti"
                                subtitle="Puoliksi"
                                stars={2}
                                theme="purple"
                            />
                            <RewardCard
                                title="Possupuusti"
                                subtitle="Laaman tuoma"
                                stars={1}
                                theme="blue"
                            />
                            <RewardCard
                                title="Viinapäiväsetti"
                                subtitle="Lunastettu eilen"
                                stars={17}
                                theme="red"
                                isRedeemed={true}
                            />
                        </View>

                        <View style={{ height: 100 }} />
                    </ScrollView>

                    {/* Floating Action Button */}
                    <View style={styles.fabContainer}>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            accessibilityRole="button"
                            accessibilityLabel="Lisää uusi palkinto"
                            style={styles.fab}
                        >
                            <MaterialIcons name="add" size={24} color="#ffffff" />
                            <Text style={styles.fabText}>Lisää uusi palkinto</Text>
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
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: StitchSpacing.lg,
        paddingVertical: StitchSpacing.md,
        borderBottomWidth: 1,
        zIndex: 10,
    },
    headerTitle: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.xl,
        fontWeight: '700',
    },
    addButton: {
        width: 40,
        height: 40,
        borderRadius: StitchRadius.full,
        alignItems: 'center',
        justifyContent: 'center',
    },
    scrollContent: {
        padding: StitchSpacing.lg,
        marginTop: StitchSpacing.xxl,
    },
    summaryCard: {
        borderRadius: StitchRadius.xl, // rounded-xl
        padding: StitchSpacing.xl, // p-5
        marginBottom: 8,
        overflow: 'hidden',
        position: 'relative',
        height: 140, // approximate
        justifyContent: 'center',
        // shadow
        shadowColor: "#135bec",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    summaryContent: {
        zIndex: 2,
    },
    summaryLabel: {
        color: 'rgba(255,255,255,0.9)',
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
        fontWeight: '500',
        marginBottom: 4,
    },
    starsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    starCount: {
        color: '#ffffff',
        fontFamily: StitchTypography.fontFamily,
        fontSize: 36, // text-4xl roughly
        fontWeight: '700',
    },
    decorativeIcon: {
        position: 'absolute',
        top: 16,
        right: 16,
        zIndex: 1,
    },
    listHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 16,
        marginBottom: 12,
    },
    listTitle: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.base,
        fontWeight: '700',
    },
    editButton: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
        fontWeight: '500',
    },
    listContainer: {
        gap: 0, // Using marginBottom on Card instead
    },
    fabContainer: {
        position: 'absolute',
        bottom: 24,
        left: 0,
        right: 0,
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'box-none',
    },
    fab: {
        backgroundColor: StitchColors.light.primary, // always blue primary for FAB
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        height: 56,
        borderRadius: StitchRadius.full,
        paddingHorizontal: 32,
        shadowColor: StitchColors.light.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    fabText: {
        color: '#ffffff',
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.base,
        fontWeight: '700',
    },
});
