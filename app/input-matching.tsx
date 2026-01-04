
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { Stack } from 'expo-router';

export default function InputMatchingScreen() {
    const [name, setName] = useState('');
    const [month, setMonth] = useState('');
    const [result, setResult] = useState('');

    const getSeasonActivity = (userName: string, userMonth: string) => {
        if (!userName.trim()) return "Please enter a name.";

        const monthLower = userMonth.toLowerCase().trim();

        switch (monthLower) {
            case 'december':
            case 'january':
            case 'february':
                return `${userName} rides a sled`;
            case 'march':
            case 'april':
            case 'may':
                return `${userName} walks through puddles`;
            case 'june':
            case 'july':
            case 'august':
                return `${userName} sunbathes`;
            case 'september':
            case 'october':
            case 'november':
                return `${userName} collects leaves`;
            default:
                return `${userName} is learning JS`;
        }
    };

    const handlePress = () => {
        setResult(getSeasonActivity(name, month));
    };

    return (
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
            <Stack.Screen options={{ title: 'Input Pattern Matching' }} />

            <Text style={styles.label}>Name:</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Enter name (e.g. Alice)"
            />

            <Text style={styles.label}>Month:</Text>
            <TextInput
                style={styles.input}
                value={month}
                onChangeText={setMonth}
                placeholder="Enter month (e.g. January)"
            />

            <TouchableOpacity style={styles.button} onPress={handlePress}>
                <Text style={styles.buttonText}>Get Activity</Text>
            </TouchableOpacity>

            {result ? (
                <View style={styles.resultContainer}>
                    <Text style={styles.resultText}>{result}</Text>
                </View>
            ) : null}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
        color: '#333',
    },
    input: {
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        marginBottom: 20,
        fontSize: 16,
    },
    button: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    resultContainer: {
        marginTop: 30,
        padding: 20,
        backgroundColor: '#fff',
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#eee',
    },
    resultText: {
        fontSize: 18,
        fontWeight: '500',
        color: '#000',
        textAlign: 'center',
    },
});
