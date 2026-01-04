
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Stack } from 'expo-router';
import * as Location from 'expo-location';

export default function LocationScreen() {
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [address, setAddress] = useState<Location.LocationGeocodedAddress | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const getLocation = async () => {
        setLoading(true);
        setErrorMsg(null);
        setAddress(null);
        setLocation(null);

        try {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setErrorMsg('Permission to access location was denied');
                setLoading(false);
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            setLocation(location);

            // Reverse Geocoding
            let addresses = await Location.reverseGeocodeAsync({
                latitude: location.coords.latitude,
                longitude: location.coords.longitude
            });

            if (addresses && addresses.length > 0) {
                setAddress(addresses[0]);
            }

        } catch (error) {
            setErrorMsg('Error fetching location: ' + error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getLocation();
    }, []);

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Stack.Screen options={{ title: 'Location API' }} />

            {errorMsg ? (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>{errorMsg}</Text>
                </View>
            ) : null}

            <View style={styles.card}>
                <Text style={styles.title}>Coordinates</Text>
                {location ? (
                    <>
                        <Text style={styles.data}>Lat: {location.coords.latitude.toFixed(6)}</Text>
                        <Text style={styles.data}>Lon: {location.coords.longitude.toFixed(6)}</Text>
                        <Text style={styles.data}>Alt: {location.coords.altitude?.toFixed(2) ?? 'N/A'} m</Text>
                        <Text style={styles.data}>Accuracy: {location.coords.accuracy?.toFixed(1) ?? 'N/A'} m</Text>
                        <Text style={styles.data}>Speed: {location.coords.speed?.toFixed(2) ?? 0} m/s</Text>
                    </>
                ) : (
                    <Text style={styles.loading}>Waiting for location...</Text>
                )}
            </View>

            <View style={styles.card}>
                <Text style={styles.title}>Current Address</Text>
                {address ? (
                    <>
                        <Text style={styles.data}>{address.street} {address.streetNumber}</Text>
                        <Text style={styles.data}>{address.city}, {address.region}</Text>
                        <Text style={styles.data}>{address.country}</Text>
                        <Text style={styles.data}>{address.postalCode}</Text>
                    </>
                ) : (
                    <Text style={styles.loading}>{location ? 'Fetching address...' : 'Waiting for location...'}</Text>
                )}
            </View>

            <TouchableOpacity
                style={styles.button}
                onPress={getLocation}
                disabled={loading}
            >
                {loading ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>Refresh Location</Text>
                )}
            </TouchableOpacity>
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
        marginBottom: 8,
        color: '#555',
    },
    loading: {
        color: '#999',
        fontStyle: 'italic',
    },
    button: {
        backgroundColor: '#007AFF',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    errorContainer: {
        backgroundColor: '#FF3B30',
        padding: 15,
        borderRadius: 12,
        marginBottom: 20,
    },
    errorText: {
        color: '#fff',
    },
});
