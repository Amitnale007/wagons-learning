import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Check, Camera } from "lucide-react-native";
import { Todo } from "../../../types/todo.type";
import { useNavigation } from "@react-navigation/native";

type Props = {
    item: Todo
};

export default function TaskCard({ item }: Props) {
    const navigation = useNavigation<any>();

    return (
        <TouchableOpacity
            activeOpacity={0.85}
            onPress={() =>
                navigation.navigate("TaskDetail", {
                    item: item,
                })
            }
        >
            <View style={styles.card}>

                <View style={styles.content}>
                    <Text style={styles.title} numberOfLines={1}>
                        {item.title}
                    </Text>
                    <Text style={styles.status}>
                        Status:{" "}
                        <Text
                            style={{
                                color: item.completed ? "#16A34A" : "#CA8A04",
                                fontWeight: "600",
                            }}
                        >
                            {item.completed ? "Completed" : "Incomplete"}
                        </Text>
                    </Text>
                </View>

                <View
                    style={[
                        styles.rightIcon,
                        { backgroundColor: item.completed ? "#DCFCE7" : "#FEF3C7" },
                    ]}
                >
                    <Check size={16} color={item.completed ? "#16A34A" : "#CA8A04"} />
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        padding: 14,
        borderRadius: 16,
        marginVertical: 8,
        shadowColor: "#000",
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    leftIcon: {
        width: 36,
        height: 36,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    content: {
        flex: 1,
        marginLeft: 12,
    },
    title: {
        fontSize: 15,
        fontWeight: "600",
        color: "#0F172A",
    },
    status: {
        marginTop: 4,
        fontSize: 13,
        color: "#64748B",
    },
    rightIcon: {
        width: 28,
        height: 28,
        borderRadius: 999,
        alignItems: "center",
        justifyContent: "center",
    },
});
