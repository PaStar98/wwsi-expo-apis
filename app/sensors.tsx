
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { Stack } from 'expo-router';
import { Accelerometer, Gyroscope } from 'expo-sensors';

export default function SensorsScreen() {
    const [accData, setAccData] = useState({ x: 0, y: 0, z: 0 });
    const [gyroData, setGyroData] = useState({ x: 0, y: 0, z: 0 });
    const [accSubscription, setAccSubscription] = useState<any>(null);
    const [gyroSubscription, setGyroSubscription] = useState<any>(null);
    const [isShaking, setIsShaking] = useState(false);

    // Shake detection threshold
    const SHAKE_THRESHOLD = 1.2;

    const _subscribe = () => {
        // Accelerometer
        Accelerometer.setUpdateInterval(200); // 5 times per second
        const accSub = Accelerometer.addListener(data => {
            setAccData(data);
            detectShake(data);
        });
        setAccSubscription(accSub);

        // Gyroscope
        Gyroscope.setUpdateInterval(200);
        const gyroSub = Gyroscope.addListener(data => {
            setGyroData(data);
        });
        setGyroSubscription(gyroSub);
    };

    const _unsubscribe = () => {
        accSubscription && accSubscription.remove();
        setAccSubscription(null);
        gyroSubscription && gyroSubscription.remove();
        setGyroSubscription(null);
    };

    const detectShake = ({ x, y, z }: { x: number, y: number, z: number }) => {
        const magnitude = Math.sqrt(x * x + y * y + z * z);
        if (magnitude > SHAKE_THRESHOLD) {
            setIsShaking(true);
            setTimeout(() => setIsShaking(false), 500);
        }
    };

    useEffect(() => {
        _subscribe();
        return () => _unsubscribe();
    }, []);

    const toggleSensors = (value: boolean) => {
        if (value) {
            _subscribe();
        } else {
            _unsubscribe();
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Stack.Screen options={{ title: 'Sensors API' }} />

            <View style={styles.card}>
                <Text style={styles.title}>Sensor Monitoring</Text>
                <View style={styles.row}>
                    <Text style={styles.label}>Active</Text>
                    <Switch
                        value={!!accSubscription}
                        onValueChange={toggleSensors}
                        trackColor={{ false: "#767577", true: "#34C759" }}
                    />
                </View>
            </View>

            {isShaking && (
                <View style={styles.shakeAlert}>
                    <Text style={styles.shakeText}>SHAKE DETECTED!</Text>
                </View>
            )}

            <View style={styles.card}>
                <Text style={styles.title}>Accelerometer</Text>
                <Text style={styles.data}>X: {accData.x.toFixed(3)}</Text>
                <Text style={styles.data}>Y: {accData.y.toFixed(3)}</Text>
                <Text style={styles.data}>Z: {accData.z.toFixed(3)}</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.title}>Gyroscope</Text>
                <Text style={styles.data}>X: {gyroData.x.toFixed(3)}</Text>
                <Text style={styles.data}>Y: {gyroData.y.toFixed(3)}</Text>
                <Text style={styles.data}>Z: {gyroData.z.toFixed(3)}</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#f5f5f5',
        flexGrow: 1,
    },
    card: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 12,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#333',
    },
    data: {
        fontSize: 16,
        fontFamily: 'monospace',
        marginBottom: 5,
        color: '#666',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    label: {
        fontSize: 16,
        color: '#333',
    },
    shakeAlert: {
        backgroundColor: '#FF3B30',
        padding: 15,
        borderRadius: 12,
        marginBottom: 20,
        alignItems: 'center',
    },
    shakeText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
    },
});
