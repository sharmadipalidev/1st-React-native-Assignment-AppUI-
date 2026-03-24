import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const ProjectCard = () => {
  const progress = 0.65;

  return (
    <View>
      <Text style={styles.textprogress}>In Progress</Text>
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.categoryText}>GitHub</Text>
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons
                name="briefcase-variant"
                size={16}
                color="#FF6B8B"
              />
            </View>
          </View>

          <Text style={styles.title}>Function and loop {"\n"} Assignment</Text>

          <View style={styles.progressBarBackground}>
            <View
              style={[styles.progressBarFill, { width: `${progress * 100}%` }]}
            />
          </View>
        </View>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.categoryText}>UI </Text>
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons
                name="account-details"
                size={16}
                color="#FF6B8B"
              />
            </View>
          </View>

          <Text style={styles.title}>Cursor{"\n"} Mintlify</Text>

          <View style={styles.progressBarBackground}>
            <View
              style={[styles.progressBarFill, { width: `${progress * 100}%` }]}
            />
          </View>
        </View>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.categoryText}>Dom Projects</Text>
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons
                name="account-card"
                size={16}
                color="#FF6B8B"
              />
            </View>
          </View>

          <Text style={styles.title}>
            Kanban, ColorPalette {"\n"} Todo List
          </Text>

          <View style={styles.progressBarBackground}>
            <View
              style={[styles.progressBarFill, { width: `${progress * 100}%` }]}
            />
          </View>
        </View>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.categoryText}>Office Project</Text>
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons
                name="ab-testing"
                size={16}
                color="#FF6B8B"
              />
            </View>
          </View>

          <Text style={styles.title}>Grocery shopping app{"\n"} design</Text>

          <View style={styles.progressBarBackground}>
            <View
              style={[styles.progressBarFill, { width: `${progress * 100}%` }]}
            />
          </View>
        </View>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.categoryText}>Office Project</Text>
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons
                name="access-point-plus"
                size={16}
                color="#FF6B8B"
              />
            </View>
          </View>

          <Text style={styles.title}>Grocery shopping app{"\n"} design</Text>

          <View style={styles.progressBarBackground}>
            <View
              style={[styles.progressBarFill, { width: `${progress * 100}%` }]}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  textprogress: {
    fontSize: 18,
    fontWeight: "500",
    marginLeft: 20,
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#8a84f5",
    padding: 15,
    borderRadius: 24,
    width: 250,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    marginLeft: 20,
    marginBottom: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 1,
  },
  categoryText: {
    color: "#f8f9f9",
    fontSize: 14,
    fontWeight: "500",
  },
  iconContainer: {
    backgroundColor: "#FFEBF0",
    padding: 6,
    borderRadius: 8,
  },
  title: {
    color: "#1A1C1E",
    fontSize: 18,
    fontWeight: "bold",
    lineHeight: 28,
    marginBottom: 18,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: "#FFFFFF", // White track
    borderRadius: 4,
    overflow: "hidden",
    width: "100%",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#007AFF", // Solid blue progress
    borderRadius: 4,
  },
});

export default ProjectCard;
