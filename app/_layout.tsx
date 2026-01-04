
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
    return (
        <>
            <StatusBar style="dark" />
            <Stack
                screenOptions={{
                    headerStyle: {
                        backgroundColor: "#fff",
                    },
                    headerTintColor: "#000",
                    headerTitleStyle: {
                        fontWeight: "bold",
                    },
                }}
            >
                <Stack.Screen name="index" options={{ title: "Expo APIs" }} />
                <Stack.Screen name="platform-logo" options={{ title: "Platform Logo" }} />
                <Stack.Screen name="input-matching" options={{ title: "Pattern Matching" }} />
                <Stack.Screen name="camera" options={{ title: "Camera API" }} />
                <Stack.Screen name="audio" options={{ title: "Audio API" }} />
                <Stack.Screen name="vibration" options={{ title: "Vibration API" }} />
                <Stack.Screen name="sensors" options={{ title: "Sensors API" }} />
                <Stack.Screen name="location" options={{ title: "Location API" }} />
                <Stack.Screen name="battery" options={{ title: "Battery API" }} />
                <Stack.Screen name="brightness" options={{ title: "Brightness API" }} />
            </Stack>
        </>
    );
}
