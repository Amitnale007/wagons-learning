import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { RouteProp, useRoute, useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import ScreenWrapper from "../../components/ScreenWrapper";
import { RootStackParamList } from "../../navigation";
import { toggleCompleted } from "../../utils/completedStorage";

type TaskDetailRouteProp = RouteProp<RootStackParamList, "TaskDetail">;
type TaskDetailNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "TaskDetail"
>;

export default function TaskDetailScreen() {
  const route = useRoute<TaskDetailRouteProp>();
  const navigation = useNavigation<TaskDetailNavigationProp>();
  const { item } = route.params;

  const [isCompleted, setIsCompleted] = React.useState(item.completed);


  return (
    <ScreenWrapper style={styles.container}>
      <Text style={styles.title}>{item.title}</Text>

      <Text style={styles.label}>Task ID: {item.id}</Text>

      <Text style={styles.label}>
        Status:{" "}
        <Text style={{ color: item.completed ? "#16A34A" : "#CA8A04" }}>
          {item.completed ? "Completed" : "Incomplete"}
        </Text>
      </Text>

      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: isCompleted ? "#FACC15" : "#22C55E" },
        ]}
        onPress={async () => {
          await toggleCompleted(item.id);
          setIsCompleted((v) => !v);
        }}
      >
        <Text style={styles.buttonText}>
          {isCompleted ? "Mark Incomplete" : "Mark Completed"}
        </Text>
      </TouchableOpacity>

    </ScreenWrapper>
  );
}


const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 12,
  },
  button: {
    marginTop: 30,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
