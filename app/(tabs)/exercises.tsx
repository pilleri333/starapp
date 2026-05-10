import { ExerciseCard } from '@/components/ExerciseCard';
import { StitchColors, StitchRadius, StitchSpacing, StitchTypography } from '@/constants/StitchTheme';
import { addExercise, addHistoryEntry, deleteExercise, Exercise, getExercises, updateExercise } from '@/services/database';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { MaterialIcons } from '@expo/vector-icons';
import { Stack, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, Modal, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExercisesScreen() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const colors = isDark ? StitchColors.dark : StitchColors.light;
    const [exercises, setExercises] = useState<Exercise[]>([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingEx, setEditingEx] = useState<Exercise | null>(null);
    const [newExName, setNewExName] = useState('');
    const [newExDuration, setNewExDuration] = useState('');
    const [newExStars, setNewExStars] = useState('');
    const [completionModalVisible, setCompletionModalVisible] = useState(false);
    const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
    const [completionDateTime, setCompletionDateTime] = useState(new Date());
    const [completionPickerMode, setCompletionPickerMode] = useState<'date' | 'time' | null>(null);

    useFocusEffect(
        useCallback(() => {
            loadExercises();
        }, [])
    );

    const loadExercises = async () => {
        try {
            const data = await getExercises();
            setExercises(data);
        } catch (e) {
            console.error(e);
        }
    };

    const openModal = (ex?: Exercise) => {
        if (ex) {
            setEditingEx(ex);
            setNewExName(ex.name);
            setNewExDuration((ex.duration_seconds / 60).toString());
            setNewExStars(ex.stars_per_duration.toString());
        } else {
            setEditingEx(null);
            setNewExName('');
            setNewExDuration('');
            setNewExStars('');
        }
        setModalVisible(true);
    };

    const handleSaveExercise = async () => {
        if (!newExName || !newExDuration || !newExStars) {
            Alert.alert('Virhe', 'Täytä kaikki kentät');
            return;
        }
        try {
            // User inputs minutes, saving as seconds
            const durationMinutes = parseInt(newExDuration);
            if (isNaN(durationMinutes)) {
                Alert.alert('Virhe', 'Tarkista kesto');
                return;
            }
            if (editingEx) {
                await updateExercise(editingEx.id, newExName, durationMinutes * 60, parseInt(newExStars));
            } else {
                await addExercise(newExName, durationMinutes * 60, parseInt(newExStars));
            }
            setModalVisible(false);
            setNewExName('');
            setNewExDuration('');
            setNewExStars('');
            setEditingEx(null);
            loadExercises();
        } catch (e) {
            console.error(e);
            Alert.alert('Virhe', 'Tallennus epäonnistui');
        }
    };

    const formatCompletionTime = (date: Date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const formatCompletionDate = (date: Date) => {
        return date.toLocaleDateString();
    };

    const openCompletionModal = (ex: Exercise) => {
        setSelectedExercise(ex);
        setCompletionDateTime(new Date());
        setCompletionPickerMode(null);
        setCompletionModalVisible(true);
    };

    const closeCompletionModal = () => {
        setCompletionModalVisible(false);
        setSelectedExercise(null);
        setCompletionPickerMode(null);
    };

    const handleCompletionDateTimeChange = (
        mode: 'date' | 'time',
        event: DateTimePickerEvent,
        selectedDate?: Date
    ) => {
        if (Platform.OS === 'android') {
            setCompletionPickerMode(null);
        }
        if (event.type === 'dismissed' || !selectedDate) {
            return;
        }

        setCompletionDateTime((current) => {
            const next = new Date(current);
            if (mode === 'date') {
                next.setFullYear(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
            } else {
                next.setHours(selectedDate.getHours(), selectedDate.getMinutes(), 0, 0);
            }
            return next;
        });
    };

    const handleSaveCompletion = async () => {
        if (!selectedExercise) {
            return;
        }

        try {
            await addHistoryEntry({
                date: completionDateTime.toISOString(),
                type: 'EARN',
                item_id: selectedExercise.id,
                amount: selectedExercise.stars_per_duration,
                description: `Harjoitus: ${selectedExercise.name}`
            });
            closeCompletionModal();
            Alert.alert('Hienoa!', `Ansaitsit ${selectedExercise.stars_per_duration} tähteä!`);
        } catch (e) {
            console.error(e);
            Alert.alert('Virhe', 'Kirjaus epäonnistui');
        }
    };

    const handleLongPress = (ex: Exercise) => {
        Alert.alert(
            'Muokkaa harjoitusta',
            'Valitse toiminto',
            [
                { text: 'Peruuta', style: 'cancel' },
                {
                    text: 'Muokkaa',
                    onPress: () => openModal(ex)
                },
                {
                    text: 'Poista',
                    style: 'destructive',
                    onPress: () => handleDelete(ex)
                }
            ]
        );
    };

    const handleDelete = (ex: Exercise) => {
        Alert.alert(
            'Poista harjoitus',
            `Poistetaanko ${ex.name}?`,
            [
                { text: 'Peruuta', style: 'cancel' },
                {
                    text: 'Poista',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deleteExercise(ex.id);
                            loadExercises();
                        } catch (e) {
                            console.error(e);
                        }
                    }
                }
            ]
        );
    };

    const formatDuration = (seconds: number) => {
        if (seconds >= 60) {
            const mins = Math.floor(seconds / 60);
            return `${mins} min`;
        }
        return `${seconds} s`;
    };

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
                            {exercises.map((ex) => (
                                <ExerciseCard
                                    key={ex.id}
                                    title={ex.name}
                                    tag="Liikunta"
                                    requirement={formatDuration(ex.duration_seconds)}
                                    stars={ex.stars_per_duration}
                                    onPress={() => openCompletionModal(ex)}
                                    onLongPress={() => handleLongPress(ex)}
                                />
                            ))}
                            {exercises.length === 0 && (
                                <Text style={{ color: colors.textSecondary, textAlign: 'center', marginTop: 20 }}>
                                    Ei harjoituksia. Lisää ensimmäinen!
                                </Text>
                            )}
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
                            onPress={() => openModal()}
                        >
                            <MaterialIcons name="add" size={24} color="#ffffff" />
                            <Text style={styles.fabText}>Lisää uusi harjoitus</Text>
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
                            <Text style={[styles.modalTitle, { color: colors.text }]}>{editingEx ? 'Muokkaa harjoitusta' : 'Uusi harjoitus'}</Text>

                            <TextInput
                                style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
                                placeholder="Nimi (esim. Kävely)"
                                placeholderTextColor={colors.textSecondary}
                                value={newExName}
                                onChangeText={setNewExName}
                            />

                            <TextInput
                                style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
                                placeholder="Kesto minuutteina (esim. 15)"
                                placeholderTextColor={colors.textSecondary}
                                value={newExDuration}
                                onChangeText={setNewExDuration}
                                keyboardType="numeric"
                            />

                            <TextInput
                                style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
                                placeholder="Tähdet (esim. 1)"
                                placeholderTextColor={colors.textSecondary}
                                value={newExStars}
                                onChangeText={setNewExStars}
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
                                    onPress={handleSaveExercise}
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
                    visible={completionModalVisible}
                    onRequestClose={closeCompletionModal}
                >
                    <View style={styles.modalOverlay}>
                        <View style={[styles.modalView, { backgroundColor: colors.surface }]}>
                            <Text style={[styles.modalTitle, { color: colors.text }]}>Kirjaa harjoitus</Text>

                            {selectedExercise && (
                                <View style={styles.completionSummary}>
                                    <Text style={[styles.completionName, { color: colors.text }]}>{selectedExercise.name}</Text>
                                    <View style={[styles.completionStars, { backgroundColor: isDark ? '#252b3b' : '#f0f2f4' }]}>
                                        <Text style={[styles.completionStarsText, { color: colors.text }]}>+{selectedExercise.stars_per_duration}</Text>
                                        <MaterialIcons name="star" size={18} color={colors.accentYellow} />
                                    </View>
                                </View>
                            )}

                            <Text style={[styles.inputLabel, { color: colors.text }]}>Päivä</Text>
                            <TouchableOpacity
                                style={[styles.dateTimePickerButton, { borderColor: colors.border, backgroundColor: colors.background }]}
                                accessibilityRole="button"
                                accessibilityLabel="Valitse harjoituksen päivä"
                                onPress={() => setCompletionPickerMode('date')}
                            >
                                <MaterialIcons name="event" size={22} color={colors.textSecondary} />
                                <Text style={[styles.dateTimePickerText, { color: colors.text }]}>
                                    {formatCompletionDate(completionDateTime)}
                                </Text>
                            </TouchableOpacity>

                            <Text style={[styles.inputLabel, { color: colors.text }]}>Aika</Text>
                            <TouchableOpacity
                                style={[styles.dateTimePickerButton, { borderColor: colors.border, backgroundColor: colors.background }]}
                                accessibilityRole="button"
                                accessibilityLabel="Valitse harjoituksen aika"
                                onPress={() => setCompletionPickerMode('time')}
                            >
                                <MaterialIcons name="schedule" size={22} color={colors.textSecondary} />
                                <Text style={[styles.dateTimePickerText, { color: colors.text }]}>
                                    {formatCompletionTime(completionDateTime)}
                                </Text>
                            </TouchableOpacity>

                            {completionPickerMode && (
                                <DateTimePicker
                                    value={completionDateTime}
                                    mode={completionPickerMode}
                                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                    is24Hour={true}
                                    onChange={(event, selectedDate) => handleCompletionDateTimeChange(completionPickerMode, event, selectedDate)}
                                />
                            )}

                            <View style={styles.modalButtons}>
                                <TouchableOpacity
                                    style={[styles.modalButton, { backgroundColor: colors.secondary }]}
                                    onPress={closeCompletionModal}
                                >
                                    <Text style={styles.modalButtonText}>Peruuta</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.modalButton, { backgroundColor: colors.primary }]}
                                    onPress={handleSaveCompletion}
                                >
                                    <Text style={styles.modalButtonText}>Kirjaa</Text>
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
    completionSummary: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        marginBottom: 18,
    },
    completionName: {
        flex: 1,
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.lg,
        fontWeight: '700',
    },
    completionStars: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        borderRadius: StitchRadius.full,
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    completionStarsText: {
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
