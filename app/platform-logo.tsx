
import { useState } from 'react';
import { StyleSheet, Text, View, Platform, ImageBackground } from 'react-native';
import { Stack } from 'expo-router';

export default function PlatformLogoScreen() {
    const os = Platform.OS;

    const getBackgroundImage = () => {
        switch (os) {
            case 'ios':
                return { uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/IOS_logo_2017.svg/1024px-IOS_logo_2017.svg.png' };
            case 'android':
                return { uri: 'https://upload.wikimedia.org/wikipedia/commons/d/d7/Android_robot.svg' };
            case 'web':
                return { uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png' }; // React logo for web
            default:
                return { uri: 'https://via.placeholder.com/500' };
        }
    };

    return (
        <ImageBackground source={getBackgroundImage()} style={styles.background} resizeMode="contain">
            <Stack.Screen options={{ title: 'Platform Logo' }} />
            <View style={styles.overlay}>
                <Text style={styles.text}>Current Platform: {os.toUpperCase()}</Text>
                <Text style={styles.subtext}>
                    {os === 'ios' ? 'Designed for iPhone/iPad' :
                        os === 'android' ? 'Powered by Google' :
                            'Running in Browser'}
                </Text>
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    overlay: {
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: 20,
        borderRadius: 10,
    },
    text: {
        fontSize: 24,
        color: '#fff',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    subtext: {
        fontSize: 16,
        color: '#eee',
        textAlign: 'center',
        marginTop: 10,
    },
});
