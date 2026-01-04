
import { Link } from "expo-router";
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";

export default function Index() {
    const exercises = [
        { name: "Platform Logo Select", route: "/platform-logo" },
        { name: "Input & Pattern Matching", route: "/input-matching" },
        { name: "Exercise 1: Camera API", route: "/camera" },
        { name: "Exercise 2: Audio API", route: "/audio" },
        { name: "Exercise 3: Vibration API", route: "/vibration" },
        { name: "Exercise 4: Sensors API", route: "/sensors" },
        { name: "Exercise 5: Location API", route: "/location" },
        { name: "Exercise 6: Battery API", route: "/battery" },
        { name: "Exercise 7: Brightness API", route: "/brightness" },
    ];

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.header}>Choose an Exercise</Text>
            {exercises.map((exercise, index) => (
                <Link key={index} href={exercise.route} asChild>
                    <TouchableOpacity style={styles.card}>
                        <Text style={styles.cardText}>{exercise.name}</Text>
                    </TouchableOpacity>
                </Link>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        gap: 15,
        backgroundColor: "#f5f5f5",
        flexGrow: 1,
    },
    header: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
    },
    card: {
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardText: {
        fontSize: 18,
        fontWeight: "500",
        color: "#333",
    },
});
