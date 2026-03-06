import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { height, width } = Dimensions.get("window");

export default function StartingPage() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ImageBackground
        source={{
          uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/969343ea-bc7b-4791-b801-3ddd1e587931",
        }}
        resizeMode="cover"
        style={styles.backgroundImage}
      >
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          colors={["#00000000", "#000000B0"]}
          style={styles.gradient}
        >
          {/* Back Button */}
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>

          {/* Main Content */}
          <View style={styles.content}>
            <Text style={styles.text}>Thank You For Trusting Us!</Text>
            <Text style={styles.text2}>POWER AT YOUR FINGERTIPS</Text>

            {/* LOGIN AS USER BUTTON */}
            <TouchableOpacity
              style={styles.blueButton}
              onPress={() => router.push("/ChooseCategory")}
            >
              <Text style={styles.textButton}>LOGIN AS USER</Text>
            </TouchableOpacity>

            {/* LOGIN AS ADMIN BUTTON */}
            <TouchableOpacity
              style={styles.blueButton}
              onPress={() => router.push("/LoginAdmin")}
            >
              <Text style={styles.textButton}>LOGIN AS ADMIN</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  backgroundImage: {
    flex: 1,
    width,
    height: "100%",
    justifyContent: "center",
  },
  gradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
    backgroundColor: "#004AAD",
    borderRadius: 20,
    padding: 6,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  content: {
    alignItems: "center",
    width: "100%",
  },
  text: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
  },
  text2: {
    color: "#9c9a9aff",
    fontSize: 16,
    marginBottom: 29,
  },
  blueButton: {
    alignItems: "center",
    backgroundColor: "#004AAD",
    paddingVertical: 18,
    marginBottom: 18,
    borderRadius: 6,
    width: "80%",
  },
  textButton: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
