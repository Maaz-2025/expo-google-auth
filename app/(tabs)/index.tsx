// import { Image } from "expo-image";
import { StyleSheet } from "react-native";

// import { HelloWave } from "@/components/HelloWave";
// import ParallaxScrollView from "@/components/ParallaxScrollView";
// import { ThemedText } from "@/components/ThemedText";
// import { ThemedView } from "@/components/ThemedView";
import { View, Text } from "react-native";
import SignInScreen from "@/components/Auth";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.centeredBox}>
        {/* <Text>Sign in with Google</Text> */}
        <SignInScreen />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Take full screen height
    justifyContent: "center", // Vertical centering
    alignItems: "center", // Horizontal centering
    backgroundColor: "#f2f2f2",
  },
  centeredBox: {
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 8,
    elevation: 3,
  },
});
