
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { Stack } from 'expo-router';
import * as Battery from 'expo-battery';

export default function BatteryScreen() {
    const [batteryLevel, setBatteryLevel] = useState<number | null>(null);
    const [batteryState, setBatteryState] = useState<Battery.BatteryState>(Battery.BatteryState.UNKNOWN);
    const [lowPowerMode, setLowPowerMode] = useState<boolean>(false);

    useEffect(() => {
        async function setup() {
            const level = await Battery.getBatteryLevelAsync();
            const state = await Battery.getBatteryStateAsync();
            const lowPower = await Battery.isLowPowerModeEnabledAsync();

            setBatteryLevel(level);
            setBatteryState(state);
            setLowPowerMode(lowPower);
        }

        setup();

        const levelListener = Battery.addBatteryLevelListener(({ batteryLevel }) => {
            setBatteryLevel(batteryLevel);
        });

        const stateListener = Battery.addBatteryStateListener(({ batteryState }) => {
            setBatteryState(batteryState);
        });

        const lowPowerListener = Battery.addLowPowerModeListener(({ lowPowerMode }) => {
            setLowPowerMode(lowPowerMode);
        });

        return () => {
            levelListener && levelListener.remove();
            stateListener && stateListener.remove();
            lowPowerListener && lowPowerListener.remove();
        };
    }, []);

    const getBatteryColor = (level: number) => {
        if (level > 0.5) return '#34C759'; // Green
        if (level > 0.2) return '#FF9500'; // Yellow
        return '#FF3B30'; // Red
    };

    const getStatusText = (state: Battery.BatteryState) => {
        switch (state) {
            case Battery.BatteryState.CHARGING: return 'Charging';
            case Battery.BatteryState.FULL: return 'Full';
            case Battery.BatteryState.UNPLUGGED: return 'Unplugged';
            default: return 'Unknown';
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Stack.Screen options={{ title: 'Battery API' }} />

            <View style={styles.card}>
                <Text style={styles.title}>Battery Status</Text>

                <View style={styles.levelContainer}>
                    <Text style={[styles.percentage, { color: batteryLevel !== null ? getBatteryColor(batteryLevel) : '#333' }]}>
                        {batteryLevel !== null ? `${Math.round(batteryLevel * 100)}%` : 'Loading...'}
                    </Text>
                </View>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>State:</Text>
                    <Text style={styles.value}>{getStatusText(batteryState)}</Text>
                </View>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>Low Power Mode:</Text>
                    <Text style={styles.value}>{lowPowerMode ? 'Enabled' : 'Disabled'}</Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#f5f5f5',
        flexGrow: 1,
        justifyContent: 'center',
    },
    card: {
        backgroundColor: '#fff',
        padding: 30,
        borderRadius: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
        color: '#333',
    },
    levelContainer: {
        marginBottom: 40,
    },
    percentage: {
        fontSize: 64,
        fontWeight: 'bold',
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    label: {
        fontSize: 18,
        color: '#666',
    },
    value: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
});
