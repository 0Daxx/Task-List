import Colors from "@/constants/Colors";
import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Task } from "@/constants/tasks";
import { Ionicons } from "@expo/vector-icons";

const STATUS = ["To-do", "In Progress", "Done"];

type TaskCardProps = {
  task: Task;
};

export default function TaskCard({ task }: TaskCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.content}>
        {" "}
        <Text style={styles.category}> {task.category} </Text>
        <Text style={styles.title}> {task.title} </Text>
        <View style={styles.footer}>
          
          <View style={styles.timeRow} >
            <Ionicons name="time-outline" size={15} color={Colors.textPrimary}  />
            <Text style={styles.time} > {task.time} </Text>
          </View>

          <Text style={[styles.status , { color: task.status === "To-do" ? "#FF6B8A" : "#4ADE80" }]}> {task.status} </Text>

          <View style={[styles.iconBadge , { backgroundColor: task.icon.backgroundColor  }]}>
          {/* <View style={[styles.iconBadge , { backgroundColor: task.status === "To-do" ? "#FF6B8A" : "#4ADE80" }]}> */}

            <Ionicons name={task.icon.name as any } size={15} color={Colors.textPrimary}  />

          </View>

        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 18,
    marginHorizontal: 20,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  content: {
    flex: 1,
  },
  category: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    color: Colors.textPrimary,
    marginBottom: 14,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  time: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: "500",
  },
  status: {
    fontSize: 12,
    fontWeight: "600",
  },
  iconBadge: {
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 14,
  },
});


