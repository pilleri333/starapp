import { RewardCard } from '@/components/RewardCard';
import { StitchColors, StitchRadius, StitchSpacing, StitchTypography } from '@/constants/StitchTheme';
import { addHistoryEntry, addReward, deleteReward, getRewards, getUserStars, Reward, updateReward } from '@/services/database';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, Modal, Platform, RefreshControl, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RewardsScreen() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const colors = isDark ? StitchColors.dark : StitchColors.light;
    const [rewards, setRewards] = useState<Reward[]>([]);
    const [currentStars, setCurrentStars] = useState(0);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingReward, setEditingReward] = useState<Reward | null>(null);
    const [refreshing, setRefreshing] = useState(false);
    const [redeemModalVisible, setRedeemModalVisible] = useState(false);
    const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
    const [redeemDateTime, setRedeemDateTime] = useState(new Date());
    const [redeemPickerMode, setRedeemPickerMode] = useState<'date' | 'time' | null>(null);

    // Form state
    const [newName, setNewName] = useState('');
    const [newCost, setNewCost] = useState('');

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const loadData = async () => {
        try {
            const [rewardsData, starsData] = await Promise.all([
                getRewards(),
                getUserStars()
            ]);
            setRewards(rewardsData);
            setCurrentStars(starsData);
        } catch (e) {
            console.error(e);
        }
    };

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await loadData();
        setRefreshing(false);
    }, []);

    const openModal = (reward?: Reward) => {
        if (reward) {
            setEditingReward(reward);
            setNewName(reward.name);
            setNewCost(reward.cost.toString());
        } else {
            setEditingReward(null);
            setNewName('');
            setNewCost('');
        }
        setModalVisible(true);
    };

    const handleSaveReward = async () => {
        if (!newName || !newCost) {
            Alert.alert('Virhe', 'Täytä kaikki kentät');
            return;
        }
        try {
            if (editingReward) {
                await updateReward(editingReward.id, newName, parseInt(newCost));
            } else {
                await addReward(newName, parseInt(newCost));
            }
            setModalVisible(false);
            setNewName('');
            setNewCost('');
            loadData();
        } catch (e) {
            console.error(e);
            Alert.alert('Virhe', 'Tallennus epäonnistui');
        }
    };

    const formatRedeemDate = (date: Date) => {
        return date.toLocaleDateString();
    };

    const formatRedeemTime = (date: Date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const openRedeemModal = (reward: Reward) => {
        if (currentStars < reward.cost) {
            Alert.alert('Ei tarpeeksi tähtiä', `Tarvitset ${reward.cost} tähteä (sinulla ${currentStars}).`);
            return;
        }

        setSelectedReward(reward);
        setRedeemDateTime(new Date());
        setRedeemPickerMode(null);
        setRedeemModalVisible(true);
    };

    const closeRedeemModal = () => {
        setRedeemModalVisible(false);
        setSelectedReward(null);
        setRedeemPickerMode(null);
    };

    const handleRedeemDateTimeChange = (
        mode: 'date' | 'time',
        event: DateTimePickerEvent,
        selectedDate?: Date
    ) => {
        if (Platform.OS === 'android') {
            setRedeemPickerMode(null);
        }
        if (event.type === 'dismissed' || !selectedDate) {
            return;
        }

        setRedeemDateTime((current) => {
            const next = new Date(current);
            if (mode === 'date') {
                next.setFullYear(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
            } else {
                next.setHours(selectedDate.getHours(), selectedDate.getMinutes(), 0, 0);
            }
            return next;
        });
    };

    const handleSaveRedeem = async () => {
        if (!selectedReward) {
            return;
        }

        try {
            await addHistoryEntry({
                date: redeemDateTime.toISOString(),
                type: 'SPEND',
                item_id: selectedReward.id,
                amount: selectedReward.cost,
                description: `Palkinto: ${selectedReward.name}`
            });
            closeRedeemModal();
            Alert.alert('Nauti!', `${selectedReward.name} lunastettu.`);
            loadData();
        } catch (e) {
            console.error(e);
            Alert.alert('Virhe', 'Lunastus epäonnistui');
        }
    };

    const handleLongPress = (reward: Reward) => {
        Alert.alert(
            'Muokkaa palkintoa',
            'Valitse toiminto',
            [
                { text: 'Peruuta', style: 'cancel' },
                {
                    text: 'Muokkaa',
                    onPress: () => openModal(reward)
                },
                {
                    text: 'Poista',
                    style: 'destructive',
                    onPress: () => handleDelete(reward)
                }
            ]
        );
    };

    const handleDelete = (reward: Reward) => {
        Alert.alert(
            'Poista palkinto',
            `Poistetaanko ${reward.name}?`,
            [
                { text: 'Peruuta', style: 'cancel' },
                {
                    text: 'Poista',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deleteReward(reward.id);
                            loadData();
                        } catch (e) {
                            console.error(e);
                        }
                    }
                }
            ]
        );
    };

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <SafeAreaView style={{ flex: 1 }}>
                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
                        }
                    >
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
                                    <Text style={styles.starCount}>{currentStars}</Text>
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
                        </View>

                        {/* Rewards List */}
                        <View style={styles.listContainer}>
                            {rewards.map((reward) => (
                                <RewardCard
                                    key={reward.id}
                                    title={reward.name}
                                    stars={reward.cost}
                                    theme="blue" // Default theme, could be randomized or stored
                                    onPress={() => openRedeemModal(reward)}
                                    onLongPress={() => handleLongPress(reward)}
                                />
                            ))}
                            {rewards.length === 0 && (
                                <Text style={{ color: colors.textSecondary, textAlign: 'center', marginTop: 20 }}>
                                    Ei palkintoja. Lisää ensimmäinen!
                                </Text>
                            )}
                        </View>

                        <View style={{ height: 100 }} />
                    </ScrollView>

                    {/* Floating Action Button */}
                    <View style={styles.fabContainer}>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            accessibilityRole="button"
                            accessibilityLabel="Lisää uusi palkinto"
                            onPress={() => openModal()}
                            style={styles.fab}
                        >
                            <MaterialIcons name="add" size={24} color="#ffffff" />
                            <Text style={styles.fabText}>Lisää uusi palkinto</Text>
                        </TouchableOpacity>
                    </View>

                </SafeAreaView>

                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={modalVisible}
                    onRequestClose={() => setModalVisible(false)}
                >
                    <View style={styles.modalOverlay}>
                        <View style={[styles.modalView, { backgroundColor: colors.surface }]}>
                            <Text style={[styles.modalTitle, { color: colors.text }]}>{editingReward ? 'Muokkaa palkintoa' : 'Uusi palkinto'}</Text>

                            <TextInput
                                style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
                                placeholder="Nimi (esim. Jäätelö)"
                                placeholderTextColor={colors.textSecondary}
                                value={newName}
                                onChangeText={setNewName}
                            />

                            <TextInput
                                style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
                                placeholder="Hinta (tähtiä)"
                                placeholderTextColor={colors.textSecondary}
                                value={newCost}
                                onChangeText={setNewCost}
                                keyboardType="numeric"
                            />

                            <View style={styles.modalButtons}>
                                <TouchableOpacity
                                    style={[styles.modalButton, { backgroundColor: colors.secondary }]}
                                    onPress={() => setModalVisible(false)}
                                >
                                    <Text style={styles.modalButtonText}>Peruuta</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.modalButton, { backgroundColor: colors.primary }]}
                                    onPress={handleSaveReward}
                                >
                                    <Text style={styles.modalButtonText}>Tallenna</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>

                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={redeemModalVisible}
                    onRequestClose={closeRedeemModal}
                >
                    <View style={styles.modalOverlay}>
                        <View style={[styles.modalView, { backgroundColor: colors.surface }]}>
                            <Text style={[styles.modalTitle, { color: colors.text }]}>Lunasta palkinto</Text>

                            {selectedReward && (
                                <View style={styles.redeemSummary}>
                                    <Text style={[styles.redeemName, { color: colors.text }]}>{selectedReward.name}</Text>
                                    <View style={[styles.redeemStars, { backgroundColor: isDark ? '#252b3b' : '#f0f2f4' }]}>
                                        <Text style={[styles.redeemStarsText, { color: colors.text }]}>-{selectedReward.cost}</Text>
                                        <MaterialIcons name="star" size={18} color={colors.accentYellow} />
                                    </View>
                                </View>
                            )}

                            <Text style={[styles.inputLabel, { color: colors.text }]}>Päivä</Text>
                            <TouchableOpacity
                                style={[styles.dateTimePickerButton, { borderColor: colors.border, backgroundColor: colors.background }]}
                                accessibilityRole="button"
                                accessibilityLabel="Valitse lunastuksen päivä"
                                onPress={() => setRedeemPickerMode('date')}
                            >
                                <MaterialIcons name="event" size={22} color={colors.textSecondary} />
                                <Text style={[styles.dateTimePickerText, { color: colors.text }]}>
                                    {formatRedeemDate(redeemDateTime)}
                                </Text>
                            </TouchableOpacity>

                            <Text style={[styles.inputLabel, { color: colors.text }]}>Aika</Text>
                            <TouchableOpacity
                                style={[styles.dateTimePickerButton, { borderColor: colors.border, backgroundColor: colors.background }]}
                                accessibilityRole="button"
                                accessibilityLabel="Valitse lunastuksen aika"
                                onPress={() => setRedeemPickerMode('time')}
                            >
                                <MaterialIcons name="schedule" size={22} color={colors.textSecondary} />
                                <Text style={[styles.dateTimePickerText, { color: colors.text }]}>
                                    {formatRedeemTime(redeemDateTime)}
                                </Text>
                            </TouchableOpacity>

                            {redeemPickerMode && (
                                <DateTimePicker
                                    value={redeemDateTime}
                                    mode={redeemPickerMode}
                                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                    is24Hour={true}
                                    onChange={(event, selectedDate) => handleRedeemDateTimeChange(redeemPickerMode, event, selectedDate)}
                                />
                            )}

                            <View style={styles.modalButtons}>
                                <TouchableOpacity
                                    style={[styles.modalButton, { backgroundColor: colors.secondary }]}
                                    onPress={closeRedeemModal}
                                >
                                    <Text style={styles.modalButtonText}>Peruuta</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.modalButton, { backgroundColor: colors.primary }]}
                                    onPress={handleSaveRedeem}
                                >
                                    <Text style={styles.modalButtonText}>Lunasta</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>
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
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalView: {
        width: '90%',
        borderRadius: StitchRadius.lg,
        padding: StitchSpacing.xl,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalTitle: {
        fontSize: StitchTypography.sizes.xl,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
        fontFamily: StitchTypography.fontFamily,
    },
    input: {
        height: 50,
        borderWidth: 1,
        borderRadius: StitchRadius.md,
        paddingHorizontal: 10,
        marginBottom: 15,
        fontFamily: StitchTypography.fontFamily,
    },
    inputLabel: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
        fontWeight: '700',
        marginBottom: 8,
    },
    dateTimePickerButton: {
        height: 50,
        borderWidth: 1,
        borderRadius: StitchRadius.md,
        paddingHorizontal: 12,
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    dateTimePickerText: {
        flex: 1,
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.base,
    },
    redeemSummary: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        marginBottom: 18,
    },
    redeemName: {
        flex: 1,
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.lg,
        fontWeight: '700',
    },
    redeemStars: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        borderRadius: StitchRadius.full,
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    redeemStarsText: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
        fontWeight: '700',
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
    },
    modalButton: {
        flex: 1,
        borderRadius: StitchRadius.md,
        padding: 10,
        elevation: 2,
        alignItems: 'center',
    },
    modalButtonText: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
        fontFamily: StitchTypography.fontFamily,
    },
});
