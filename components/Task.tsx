import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";

const Task = () => {
  return (
    <View style={styles.containerMarginLeft}>
      <View>
        <Text style={styles.tasksize}>Task Groups</Text>
      </View>
      <ScrollView>
        <View style={styles.boxone}>
          <View>
            <Text style={styles.textcolor}>Clone Tailwind</Text>
            <Text style={styles.textcolor}>23 Tasks</Text>
          </View>

          <AnimatedCircularProgress
            size={50}
            width={4}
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

        <View style={styles.boxone}>
          <View>
            <Text style={styles.textcolor}>Conditional GitLab</Text>
            <Text style={styles.textcolor}>12 Tasks</Text>
          </View>

          <AnimatedCircularProgress
            size={50}
            width={4}
            fill={60}
            tintColor="#FFFFFF"
            backgroundColor="rgba(255, 255, 255, 0.2)"
            rotation={0}
            lineCap="round"
            duration={1500}
          >
            {(fill) => <Text style={styles.points}>{Math.round(fill)}%</Text>}
          </AnimatedCircularProgress>
        </View>

        <View style={styles.boxone}>
          <View>
            <Text style={styles.textcolor}>Blog Writing</Text>
            <Text style={styles.textcolor}>14 Tasks</Text>
          </View>

          <AnimatedCircularProgress
            size={50}
            width={4}
            fill={83}
            tintColor="#FFFFFF"
            backgroundColor="rgba(255, 255, 255, 0.2)"
            rotation={0}
            lineCap="round"
            duration={1500}
          >
            {(fill) => <Text style={styles.points}>{Math.round(fill)}%</Text>}
          </AnimatedCircularProgress>
        </View>

        <View style={styles.boxone}>
          <View>
            <Text style={styles.textcolor}>Group Project </Text>
            <Text style={styles.textcolor}>23 Tasks</Text>
          </View>

          <AnimatedCircularProgress
            size={50}
            width={4}
            fill={65}
            tintColor="#FFFFFF"
            backgroundColor="rgba(255, 255, 255, 0.2)"
            rotation={0}
            lineCap="round"
            duration={1500}
          >
            {(fill) => <Text style={styles.points}>{Math.round(fill)}%</Text>}
          </AnimatedCircularProgress>
        </View>

        <View style={styles.boxone}>
          <View>
            <Text style={styles.textcolor}>Auth Revised</Text>
            <Text style={styles.textcolor}>2 Tasks</Text>
          </View>

          <AnimatedCircularProgress
            size={50}
            width={4}
            fill={45}
            tintColor="#FFFFFF"
            backgroundColor="rgba(255, 255, 255, 0.2)"
            rotation={0}
            lineCap="round"
            duration={1500}
          >
            {(fill) => <Text style={styles.points}>{Math.round(fill)}%</Text>}
          </AnimatedCircularProgress>
        </View>

        <View style={styles.boxone}>
          <View>
            <Text style={styles.textcolor}>Express practice</Text>
            <Text style={styles.textcolor}>3 Tasks</Text>
          </View>

          <AnimatedCircularProgress
            size={50}
            width={4}
            fill={65}
            tintColor="#FFFFFF"
            backgroundColor="rgba(255, 255, 255, 0.2)"
            rotation={0}
            lineCap="round"
            duration={1500}
          >
            {(fill) => <Text style={styles.points}>{Math.round(fill)}%</Text>}
          </AnimatedCircularProgress>
        </View>
      </ScrollView>
    </View>
  );
};

export default Task;

const styles = StyleSheet.create({
  containerMarginLeft: {},
  tasksize: {
    marginLeft: 20,
    fontSize: 18,
    fontWeight: "500",
    marginBottom: 20,
  },
  boxone: {
    flex: 1,
    justifyContent: "space-between",
    flexDirection: "row",
    backgroundColor: "#3b65d8",
    padding: 12,
    marginLeft: 20,
    marginRight: 20,

    marginBottom: 18,
    borderRadius: 20,
  },
  textcolor: {
    color: "#f7f8f9",
    flex: 1,
  },
  points: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
});
