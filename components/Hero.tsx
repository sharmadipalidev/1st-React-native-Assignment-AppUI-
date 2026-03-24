import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";

const Hero = () => {
  return (
    <View style={styles.bgcolor}>
      <View>
        <Text style={styles.textcolor}>your today's task</Text>
        <Text style={styles.textcolor}>almost done!</Text>
        <View style={styles.button}>
          <Text style={styles.buttonText}>View Task</Text>
        </View>
      </View>
      <View>
        <AnimatedCircularProgress
          size={70}
          width={6}
          fill={85}
          tintColor="#FFFFFF"
          backgroundColor="rgba(255, 255, 255, 0.2)"
          rotation={0}
          lineCap="round"
          duration={1500}
        >
          {(fill) => <Text style={styles.points}>{Math.round(fill)}%</Text>}
        </AnimatedCircularProgress>
      </View>
    </View>
  );
};

export default Hero;

const styles = StyleSheet.create({
  bgcolor: {
    backgroundColor: "#4593c7",
    padding: 20,
    marginHorizontal: 20,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  textcolor: {
    color: "#ffffff",
  },

  button: {
    backgroundColor: "#F3E8FF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 15,
    alignSelf: "flex-start",
    marginTop: 20,
  },
  buttonText: {
    color: "#4593c7",
    fontWeight: "bold",
  },

  points: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
});
