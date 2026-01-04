
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Platform } from 'react-native';
import { Stack } from 'expo-router';
import { Audio } from 'expo-av';

export default function AudioScreen() {
    const [recording, setRecording] = useState<Audio.Recording | null>(null);
    const [sound, setSound] = useState<Audio.Sound | null>(null);
    const [permissionResponse, requestPermission] = Audio.usePermissions();
    const [isRecording, setIsRecording] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [duration, setDuration] = useState(0); // in seconds
    const [recordingUri, setRecordingUri] = useState<string | null>(null);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isRecording) {
            interval = setInterval(() => {
                setDuration((prev) => prev + 1);
            }, 1000);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isRecording]);

    async function startRecording() {
        try {
            if (permissionResponse?.status !== 'granted') {
                console.log('Requesting permission..');
                await requestPermission();
            }

            await Audio.setAudioModeAsync({
                allowsRecordingIOS: true,
                playsInSilentModeIOS: true,
            });

            console.log('Starting recording..');
            const { recording } = await Audio.Recording.createAsync(
                Audio.RecordingOptionsPresets.HIGH_QUALITY
            );
            setRecording(recording);
            setIsRecording(true);
            setDuration(0);
            console.log('Recording started');
        } catch (err) {
            console.error('Failed to start recording', err);
        }
    }

    async function stopRecording() {
        console.log('Stopping recording..');
        if (!recording) return;

        setRecording(null);
        setIsRecording(false);
        await recording.stopAndUnloadAsync();

        const uri = recording.getURI();
        setRecordingUri(uri);
        console.log('Recording stopped and stored at', uri);
    }

    async function playSound() {
        if (!recordingUri) return;
        console.log('Loading Sound');

        try {
            const { sound } = await Audio.Sound.createAsync({ uri: recordingUri });
            setSound(sound);
            setIsPlaying(true);

            console.log('Playing Sound');
            await sound.playAsync();

            sound.setOnPlaybackStatusUpdate((status) => {
                if (status.isLoaded && status.didJustFinish) {
                    setIsPlaying(false);
                }
            });
        } catch (error) {
            console.log('Error playing sound', error);
        }
    }

    async function stopSound() {
        if (sound) {
            await sound.stopAsync();
            setIsPlaying(false);
        }
    }

    useEffect(() => {
        return sound
            ? () => {
                console.log('Unloading Sound');
                sound.unloadAsync();
            }
            : undefined;
    }, [sound]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ title: 'Audio API' }} />

            <View style={styles.statusContainer}>
                <Text style={styles.statusText}>
                    Status: {isRecording ? 'Recording' : isPlaying ? 'Playing' : 'Ready'}
                </Text>
                <Text style={styles.timerText}>{formatTime(duration)}</Text>
            </View>

            <View style={styles.controls}>
                <TouchableOpacity
                    style={[styles.button, isRecording ? styles.recordingButton : null]}
                    onPress={isRecording ? stopRecording : startRecording}
                >
                    <Text style={styles.buttonText}>
                        {isRecording ? 'Stop Recording' : 'Start Recording'}
                    </Text>
                </TouchableOpacity>

                {recordingUri && !isRecording && (
                    <TouchableOpacity
                        style={[styles.button, styles.playButton]}
                        onPress={isPlaying ? stopSound : playSound}
                    >
                        <Text style={styles.buttonText}>
                            {isPlaying ? 'Stop Playback' : 'Play Recording'}
                        </Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 20,
    },
    statusContainer: {
        marginBottom: 50,
        alignItems: 'center',
    },
    statusText: {
        fontSize: 20,
        marginBottom: 10,
        fontWeight: '600',
    },
    timerText: {
        fontSize: 48,
        fontWeight: 'bold',
        fontVariant: ['tabular-nums'],
        color: '#333',
    },
    controls: {
        width: '100%',
        gap: 20,
    },
    button: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
    },
    recordingButton: {
        backgroundColor: '#FF3B30',
    },
    playButton: {
        backgroundColor: '#34C759',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
