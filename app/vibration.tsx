
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { Stack } from 'expo-router';
import * as Haptics from 'expo-haptics';

export default function VibrationScreen() {
    const triggerHaptic = (type: string) => {
        switch (type) {
            case 'light':
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                break;
            case 'medium':
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                break;
            case 'heavy':
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                break;
            case 'success':
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                break;
            case 'warning':
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
                break;
            case 'error':
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
                break;
            case 'custom':
                // Custom pattern (SOS) not fully supported by Haptics API directly, usually uses Vibration API
                // But for this exercise we stick to expo-haptics as requested in prompt, 
                // or trigger a sequence.
                // Let's stick to simple Haptics methods as Haptics API is simpler.
                // Simulating custom with sequence:
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy), 200);
                setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy), 400);
                break;
        }
    };

    const Button = ({ title, type, color = '#007AFF' }: { title: string, type: string, color?: string }) => (
        <TouchableOpacity
            style={[styles.button, { backgroundColor: color }]}
            onPress={() => triggerHaptic(type)}
        >
            <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
    );

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Stack.Screen options={{ title: 'Vibration API' }} />
            <Text style={styles.header}>Haptic Feedback</Text>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Impact</Text>
                <Button title="Light Impact" type="light" />
                <Button title="Medium Impact" type="medium" />
                <Button title="Heavy Impact" type="heavy" />
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Notification</Text>
                <Button title="Success" type="success" color="#34C759" />
                <Button title="Warning" type="warning" color="#FF9500" />
                <Button title="Error" type="error" color="#FF3B30" />
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Custom</Text>
                <Button title="SOS Pattern (Simulated)" type="custom" color="#5856D6" />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#fff',
        flexGrow: 1,
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
    },
    section: {
        marginBottom: 30,
        gap: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 10,
        color: '#666',
    },
    button: {
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
