// app/CustomerRegister.tsx

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "../context/AuthContext";

export default function SignupScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { customerRegister } = useAuth();

  const handleCreateAccount = async () => {
    // Validation checks
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match!");
      return;
    }
    if (!fullName || !email || !phoneNumber || !password) {
      Alert.alert("Error", "Please fill all fields.");
      return;
    }

    if (loading) return;
    setLoading(true);

    try {
      await customerRegister(fullName, email, phoneNumber, password);
      console.log("ACCOUNT CREATED SUCCESSFULLY");

      Alert.alert(
        "Account Created!",
        "Your account has been created successfully.",
        [
          {
            text: "OK",
            onPress: () => router.push("/CustomerLogin"), // ✅ Redirect to login
          },
        ],
        { cancelable: false }
      );
    } catch (error: any) {
      console.error("--- REGISTRATION FAILED ---");
      console.error(error);

      if (error.response) {
        Alert.alert(
          "Registration Failed",
          error.response.data.message || "Unable to create account."
        );
      } else if (error.request) {
        Alert.alert(
          "Network Error",
          "Cannot connect to server. Please check your internet or IP address."
        );
      } else {
        Alert.alert("Error", error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color="#004AAD" />
      </TouchableOpacity>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{ paddingTop: 120, paddingBottom: 50 }}
      >
        <View style={styles.form}>
          <Text style={styles.title}>Create your Account</Text>
          <Text style={styles.subtitle}>
            Please fill in your details to create your account
          </Text>

          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter your full name"
            placeholderTextColor="#aaa"
          />

          <Text style={[styles.label, { marginTop: 15 }]}>Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            placeholderTextColor="#aaa"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={[styles.label, { marginTop: 15 }]}>Phone Number</Text>
          <TextInput
            style={styles.input}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="Enter phone number"
            placeholderTextColor="#aaa"
            keyboardType="phone-pad"
          />

          <Text style={[styles.label, { marginTop: 15 }]}>Password</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={[styles.input, { paddingRight: 44 }]}
              value={password}
              onChangeText={setPassword}
              placeholder="Enter password"
              placeholderTextColor="#aaa"
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowPassword((s) => !s)}
              accessibilityLabel="Toggle password visibility"
            >
              <Ionicons
                name={showPassword ? "eye" : "eye-off"}
                size={22}
                color="#615C5C"
              />
            </TouchableOpacity>
          </View>

          <Text style={[styles.label, { marginTop: 15 }]}>Confirm Password</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={[styles.input, { paddingRight: 44 }]}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Confirm password"
              placeholderTextColor="#aaa"
              secureTextEntry={!showConfirmPassword}
            />
            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowConfirmPassword((s) => !s)}
              accessibilityLabel="Toggle confirm password visibility"
            >
              <Ionicons
                name={showConfirmPassword ? "eye" : "eye-off"}
                size={22}
                color="#615C5C"
              />
            </TouchableOpacity>
          </View>

          {/* Create Account Button */}
          <TouchableOpacity
            style={styles.createButton}
            onPress={handleCreateAccount}
            disabled={loading}
          >
            <Text style={styles.createButtonText}>
              {loading ? "Creating Account..." : "Create an account"}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.signInView}
          onPress={() => router.push("/CustomerLogin")}
        >
          <Text style={styles.signInText}>Already have an account? Sign in</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  scrollView: { flex: 1, backgroundColor: "#FFFFFF" },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 5,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  form: { marginHorizontal: 30, marginBottom: 20 },
  title: {
    color: "#004AAD",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "left",
  },
  subtitle: {
    color: "#615C5C",
    fontSize: 14,
    marginBottom: 20,
    textAlign: "left",
  },
  label: { color: "#615C5C", fontSize: 14, fontWeight: "bold", marginBottom: 7 },
  inputContainer: {
    position: "relative",
  },
  eyeButton: {
    position: "absolute",
    right: 12,
    top: 12,
    height: 24,
    width: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    borderColor: "#615C5C",
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 6,
    fontSize: 14,
    color: "#262626",
  },
  createButton: {
    backgroundColor: "#004AAD",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  createButtonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "bold" },
  signInView: { alignItems: "center", marginTop: 20, marginBottom: 30 },
  signInText: { color: "#004AAD", fontSize: 14, fontWeight: "bold" },
});