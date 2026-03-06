// app/CustomerLogin.tsx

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

export default function CustomerLoginScreen() {
  const router = useRouter();
  const { customerLogin } = useAuth();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  /* ================= LOGIN ================= */

  const handleLogin = async () => {
    if (loading) return;

    if (!phone || !password) {
      Alert.alert("Error", "Please enter phone number and password");
      return;
    }

    setLoading(true);

    try {
      await customerLogin(phone, password);

      Alert.alert("Login Successful", "Welcome to ElectriFind", [
        {
          text: "Continue",
          onPress: () => router.replace("/HomeMap"),
        },
      ]);
    } catch (error: any) {
      Alert.alert(
        "Login Failed",
        error?.response?.data?.message ||
          error?.message ||
          "Invalid phone number or password"
      );
    } finally {
      setLoading(false);
    }
  };

  /* ================= UI ================= */

  return (
    <SafeAreaView style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.replace("/ChooseCategory")}
      >
        <Ionicons name="arrow-back" size={28} color="#004AAD" />
      </TouchableOpacity>

      <ScrollView
        contentContainerStyle={{ paddingTop: 120, paddingBottom: 50 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.form}>
          <Text style={styles.title}>Customer Login</Text>
          <Text style={styles.subtitle}>
            Please enter your phone number and password
          </Text>

          {/* Phone */}
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter phone number"
            keyboardType="phone-pad"
            autoCapitalize="none"
          />

          {/* Password */}
          <Text style={[styles.label, { marginTop: 15 }]}>Password</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={[styles.input, { paddingRight: 44 }]}
              value={password}
              onChangeText={setPassword}
              placeholder="Enter password"
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={showPassword ? "eye" : "eye-off"}
                size={22}
                color="#615C5C"
              />
            </TouchableOpacity>
          </View>

          {/* Login Button */}
          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={styles.loginButtonText}>
              {loading ? "Logging in..." : "Login"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Register */}
        <TouchableOpacity
          style={styles.signUpView}
          onPress={() => router.push("/CustomerRegister")}
        >
          <Text style={styles.signUpText}>
            Don't have an account? Sign up
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */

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
    elevation: 3,
  },

  form: {
    marginHorizontal: 30,
  },

  title: {
    color: "#004AAD",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },

  subtitle: {
    color: "#615C5C",
    fontSize: 14,
    marginBottom: 20,
  },

  label: {
    color: "#615C5C",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 7,
  },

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
  },

  loginButton: {
    backgroundColor: "#004AAD",
    paddingVertical: 16,
    borderRadius: 8,
    marginTop: 25,
    alignItems: "center",
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  signUpView: {
    alignItems: "center",
    marginTop: 20,
  },

  signUpText: {
    color: "#004AAD",
    fontSize: 14,
    fontWeight: "bold",
  },
});
