import { ExerciseCard } from '@/components/ExerciseCard';
import { StitchColors, StitchRadius, StitchSpacing, StitchTypography } from '@/constants/StitchTheme';
import { MaterialIcons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExercisesScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const colors = isDark ? StitchColors.dark : StitchColors.light;

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <SafeAreaView style={{ flex: 1 }}>

                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Context Description */}
                        <View style={styles.contextContainer}>
                            <Text style={[styles.contextTitle, { color: colors.text }]}>Tähtien ansaitseminen</Text>
                            <Text style={[styles.contextDescription, { color: colors.textSecondary }]}>
                                Määritä liikuntaharjoitukset sekä kuinka paljon aktiivisuutta tarvitaan yhden tähden ansaitsemiseen.
                            </Text>
                        </View>

                        {/* Exercise List */}
                        <View style={styles.listContainer}>
                            <ExerciseCard
                                title="Kävely"
                                tag="Reipas tahti"
                                requirement="15 min"
                                stars={1}
                            />
                            <ExerciseCard
                                title="Pullukkalaite"
                                tag="Korkea syke"
                                requirement="5 min"
                                stars={1}
                            />
                            <ExerciseCard
                                title="Nintendopeli"
                                tag="Korkea syke"
                                requirement="5 min"
                                stars={1}
                            />
                            <ExerciseCard
                                title="Miekkailu/Nyrkkeily"
                                tag="Korkea syke"
                                requirement="5 min"
                                stars={1}
                            />
                            <ExerciseCard
                                title="Kuntosali"
                                tag="Lihaskunto"
                                requirement="1 tunti"
                                stars={4}
                            />
                            <ExerciseCard
                                title="Uinti"
                                tag="Lihaskunto"
                                requirement="1 tunti"
                                stars={5}
                            />
                            <ExerciseCard
                                title="Sulkapallo/Padel"
                                tag="Korkea syke"
                                requirement="1 tunti"
                                stars={5}
                            />
                            <ExerciseCard
                                title="Siivoaminen"
                                tag="Aktiivinen liikunta"
                                requirement="30 min"
                                stars={2}
                            />
                            <ExerciseCard
                                title="Lettujen paisto"
                                tag="Seisominen"
                                requirement="30 min"
                                stars={1}
                            />
                            {/* Extra item to demonstrate scrolling if needed */}
                        </View>

                        {/* Spacer for FAB */}
                        <View style={{ height: 100 }} />
                    </ScrollView>

                    {/* Floating Action Button Container */}
                    <View style={[styles.fabContainer, { backgroundColor: 'transparent' }]}>
                        {/* Gradient replacement: solid fade or just transparent with button shadow */}
                        <TouchableOpacity
                            activeOpacity={0.8}
                            style={[styles.fab, { backgroundColor: colors.primary, shadowColor: colors.primary }]}
                            accessibilityRole="button"
                            accessibilityLabel="Lisää uusi harjoitus"
                        >
                            <MaterialIcons name="add-circle" size={24} color="#ffffff" />
                            <Text style={styles.fabText}>Lisää uusi harjoitus</Text>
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
        // Blur effect usually requires Expo BlurView, keeping it simple simple opaque for now
        zIndex: 10,
    },
    iconButton: {
        width: 40,
        height: 40,
        borderRadius: StitchRadius.full,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.lg,
        fontWeight: '700',
    },
    scrollContent: {
        paddingBottom: 24,
        marginTop: StitchSpacing.xxl,
    },
    contextContainer: {
        paddingHorizontal: StitchSpacing.xl,
        paddingTop: StitchSpacing.xxl,
        paddingBottom: StitchSpacing.sm,
    },
    contextTitle: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.xl,
        fontWeight: '700',
        marginBottom: 8,
    },
    contextDescription: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
        lineHeight: 20,
    },
    listContainer: {
        marginTop: StitchSpacing.lg,
        paddingHorizontal: StitchSpacing.lg,
        gap: 12,
    },
    fabContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: StitchSpacing.lg,
        paddingBottom: Platform.OS === 'ios' ? 0 : StitchSpacing.lg, // SafeAreaView handles ios padding
        alignItems: 'center',
        justifyContent: 'center',
        // In a real app, use LinearGradient here for the fade up
    },
    fab: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 56,
        borderRadius: StitchRadius.lg,
        paddingHorizontal: StitchSpacing.xxxl,
        width: '100%',
        maxWidth: 380,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
        gap: 8,
    },
    fabText: {
        color: '#ffffff',
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.lg,
        fontWeight: '700',
    },
});
