import { StitchColors, StitchRadius, StitchSpacing, StitchTypography } from '@/constants/StitchTheme';
import { HistoryEntry, getHistory } from '@/services/database';
import { MaterialIcons } from '@expo/vector-icons';
import { Stack, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View, useColorScheme } from 'react-native';

export default function HistoryScreen() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const colors = isDark ? StitchColors.dark : StitchColors.light;
    const [history, setHistory] = useState<HistoryEntry[]>([]);

    useFocusEffect(
        useCallback(() => {
            loadHistory();
        }, [])
    );

    const loadHistory = async () => {
        try {
            const data = await getHistory();
            setHistory(data);
        } catch (e) {
            console.error(e);
        }
    };

    const formatDate = (isoString: string) => {
        const date = new Date(isoString);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const renderItem = ({ item }: { item: HistoryEntry }) => {
        const isEarn = item.type === 'EARN';
        const iconName = isEarn ? 'add-circle' : 'remove-circle';
        const iconColor = isEarn ? colors.primary : colors.red;
        const amountPrefix = isEarn ? '+' : '-';

        return (
            <View style={[styles.card, { backgroundColor: colors.surface, shadowColor: colors.text }]}>
                <View style={[styles.iconContainer, { backgroundColor: isEarn ? colors.blueLight : colors.redLight }]}>
                    <MaterialIcons name={iconName} size={24} color={iconColor} />
                </View>
                <View style={styles.contentContainer}>
                    <Text style={[styles.description, { color: colors.text }]}>{item.description || 'Ei kuvausta'}</Text>
                    <Text style={[styles.date, { color: colors.textSecondary }]}>{formatDate(item.date)}</Text>
                </View>
                <View style={styles.amountContainer}>
                    <Text style={[styles.amount, { color: iconColor }]}>
                        {amountPrefix}{item.amount}
                    </Text>
                    <MaterialIcons name="star" size={16} color={colors.starYellow} />
                </View>
            </View>
        );
    };

    return (
        <>
            <Stack.Screen options={{
                headerShown: true,
                title: 'Historia',
                headerStyle: { backgroundColor: colors.background },
                headerTintColor: colors.text,
                headerShadowVisible: false,
                headerTitleStyle: { fontFamily: StitchTypography.fontFamily, fontWeight: '700' }
            }} />
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <FlatList
                    data={history}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>Ei historiaa vielä.</Text>
                    }
                />
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    listContent: {
        padding: StitchSpacing.lg,
        gap: StitchSpacing.md,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: StitchSpacing.md,
        borderRadius: StitchRadius.lg,
        // shadow
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: StitchRadius.full,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: StitchSpacing.md,
    },
    contentContainer: {
        flex: 1,
    },
    description: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.base,
        fontWeight: '600',
        marginBottom: 2,
    },
    date: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.sm,
    },
    amountContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    amount: {
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.lg,
        fontWeight: '700',
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        fontFamily: StitchTypography.fontFamily,
        fontSize: StitchTypography.sizes.base,
    },
});
