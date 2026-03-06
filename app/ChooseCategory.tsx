import { Ionicons } from "@expo/vector-icons"; // ✅ Import icon library
import { useRouter } from "expo-router";
import React from "react";
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

export default function StartingPage() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* ✅ Back Arrow */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color="#004AAD" />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <Image
          source={{
            uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/2d565027-af38-45b0-932d-73b6b878cf30",
          }}
          resizeMode="stretch"
          style={styles.image}
        />

        <Text style={styles.text}>Welcome to ElectriFind</Text>

        {/* Customer Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/CustomerLogin")}
        >
          <Text style={styles.text2}>I am a Customer</Text>
        </TouchableOpacity>

        {/* Shopkeeper Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/ShopkeeperLogin")}
        >
          <Text style={styles.text2}>I am a Shopkeeper</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 5,
    elevation: 3, // subtle shadow for Android
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  image: {
    height: 300,
    width: "100%",
    marginBottom: 30,
  },
  text: {
    color: "#615C5C",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#004AAD",
    borderRadius: 7,
    paddingVertical: 18,
    paddingHorizontal: 40,
    alignItems: "center",
    marginBottom: 20,
    width: "80%",
  },
  text2: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
