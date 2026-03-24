import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
const Header = () => {
  return (
    <View style={styles.container}>
      <View style={styles.leftSide}>
        <Image
          style={styles.avatar}
          source={require("../assets/images/kuku.jpeg")}
        />
        <View>
          <Text style={styles.greeting}>Hello</Text>
          <Text style={styles.name}>I am Kuku</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.bell}>
        <Ionicons name="notifications" size={22} color="#1A1A2E" />
        <View style={styles.badge} />
      </TouchableOpacity>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  leftSide: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    height: 48,
    width: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: "#5b67ea",
  },
  greeting: {
    fontSize: 12,
    color: "#888",
    fontWeight: "500",
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a2e",
  },
  badge: {
    position: "absolute",
    top: 8,
    right: 8,
    height: 8,
    width: 8,
    backgroundColor: "#ff5252",
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: "#f0eeff",
  },
  bell: {
    height: 42,
    width: 42,
    borderRadius: 29,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f0eeff",
  },
});
