
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { Stack } from 'expo-router';
import * as Brightness from 'expo-brightness';
import Slider from '@react-native-community/slider';

export default function BrightnessScreen() {
    const [brightness, setBrightness] = useState<number>(0.5);
    const [permissionGranted, setPermissionGranted] = useState(false);

    useEffect(() => {
        (async () => {
            const { status } = await Brightness.requestPermissionsAsync();
            if (status === 'granted') {
                setPermissionGranted(true);
                const current = await Brightness.getBrightnessAsync();
                setBrightness(current);
            }
        })();
    }, []);

    const updateBrightness = async (value: number) => {
        setBrightness(value);
        if (permissionGranted) {
            await Brightness.setBrightnessAsync(value);
        }
    };

    const PresetButton = ({ level, label }: { level: number, label: string }) => (
        <TouchableOpacity
            style={styles.presetButton}
            onPress={() => updateBrightness(level)}
        >
            <Text style={styles.presetText}>{label}</Text>
        </TouchableOpacity>
    );

    const resetToSystem = async () => {
        if (Platform.OS === 'android') {
            await Brightness.restoreSystemBrightnessAsync();
            const current = await Brightness.getBrightnessAsync();
            setBrightness(current);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Stack.Screen options={{ title: 'Brightness API' }} />

            <View style={styles.card}>
                <Text style={styles.header}>Screen Brightness</Text>
                <Text style={styles.value}>{Math.round(brightness * 100)}%</Text>

                <Slider
                    style={styles.slider}
                    minimumValue={0}
                    maximumValue={1}
                    value={brightness}
                    onValueChange={updateBrightness}
                    minimumTrackColor="#007AFF"
                    maximumTrackColor="#000000"
                    thumbTintColor="#007AFF"
                />

                <View style={styles.presets}>
                    <PresetButton level={0.25} label="Dim" />
                    <PresetButton level={0.5} label="Medium" />
                    <PresetButton level={0.75} label="Bright" />
                    <PresetButton level={1.0} label="Max" />
                </View>

                <TouchableOpacity style={styles.resetButton} onPress={resetToSystem}>
                    <Text style={styles.resetText}>Reset to System</Text>
                </TouchableOpacity>

                {!permissionGranted && (
                    <Text style={styles.warning}>Permission required to change system brightness.</Text>
                )}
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
        padding: 20,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    header: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
    },
    value: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#007AFF',
        marginBottom: 30,
    },
    slider: {
        width: '100%',
        height: 40,
        marginBottom: 30,
    },
    presets: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        width: '100%',
        gap: 10,
        marginBottom: 20,
    },
    presetButton: {
        backgroundColor: '#eee',
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 8,
        minWidth: '20%',
        alignItems: 'center',
    },
    presetText: {
        fontWeight: '600',
        color: '#333',
    },
    warning: {
        color: '#FF3B30',
        marginTop: 20,
        textAlign: 'center',
    },
    resetButton: {
        marginTop: 10,
        padding: 10,
    },
    resetText: {
        color: '#007AFF',
        fontSize: 16,
    }
});
