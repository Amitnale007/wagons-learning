import React, { useState } from "react";
import {
    Text,
    StyleSheet,
    ActivityIndicator,
    FlatList,
    View,
    TouchableOpacity,
} from "react-native";
import ScreenWrapper from "../../components/ScreenWrapper";
import SegmentedControl from "../../components/SegmentedControl";
import { useGetTodos } from "../../api/useGetTodos";
import TaskCard from "../../components/Cards/TaskCard";
import { useFocusEffect } from "@react-navigation/native";

export default function HomeScreen() {
    const [filter, setFilter] = useState("All");
    const { todos = [], loading, error, refetch } = useGetTodos();

    const filteredTodos = todos.filter((todo) => {
        if (filter === "Completed") return todo.completed;
        if (filter === "Incomplete") return !todo.completed;
        return true;
    });

    useFocusEffect(
        React.useCallback(() => {
            refetch();
        }, [])
    );


    return (
        <ScreenWrapper style={styles.container}>
            <Text style={styles.title}>Task Explorer</Text>

            <SegmentedControl
                options={["All", "Completed", "Incomplete"]}
                value={filter}
                onChange={setFilter}
            />

            {loading && (
                <View style={styles.center}>
                    <ActivityIndicator size="large" />
                </View>
            )}

            {!loading && error && (
                <View style={styles.center}>
                    <Text style={styles.error}>{error}</Text>
                    <TouchableOpacity onPress={refetch}>
                        <Text style={styles.retry}>Retry</Text>
                    </TouchableOpacity>
                </View>
            )}

            {!loading && !error && (
                <FlatList
                    data={filteredTodos}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <TaskCard item={item} />
                    )}
                />

            )}
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
    },
    title: {
        fontSize: 26,
        fontWeight: "bold",
        marginBottom: 12,
        textAlign: "center",
    },
    center: {
        marginTop: 40,
        alignItems: "center",
    },
    error: {
        color: "#DC2626",
        marginBottom: 12,
    },
    retry: {
        color: "#2563EB",
        fontWeight: "600",
    },
    card: {
        backgroundColor: "#fff",
        padding: 14,
        borderRadius: 12,
        marginVertical: 6,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    todoTitle: {
        fontSize: 16,
        fontWeight: "500",
        marginBottom: 4,
    },
    status: {
        fontSize: 13,
        fontWeight: "600",
    },
});
