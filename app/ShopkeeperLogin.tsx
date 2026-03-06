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

export default function ShopkeeperLoginScreen() {
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // 🔥 this now controls authentication
  const { shopkeeperLogin } = useAuth();

  /* ================= LOGIN HANDLER ================= */

  const handleLogin = async () => {
    if (!phone || !password) {
      Alert.alert("Error", "Please enter both phone number and password");
      return;
    }

    setLoading(true);

    try {
      // 👇 THIS is the important part
      await shopkeeperLogin(phone, password);

      // DO NOT navigate manually
      // _layout.tsx will auto redirect based on role
      Alert.alert("Success", "Welcome Shopkeeper!");
    } catch (error: any) {
      console.log("Login error:", error);
      Alert.alert(
        "Login Failed",
        error?.message || "Invalid credentials or server error"
      );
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
          <Text style={styles.title}>Shopkeeper Login</Text>
          <Text style={styles.subtitle}>
            Please enter your phone number and password
          </Text>

          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter your phone number"
            placeholderTextColor="#aaa"
            keyboardType="phone-pad"
          />

          <Text style={[styles.label, { marginTop: 15 }]}>Password</Text>

          <View style={styles.inputContainer}>
            <TextInput
              style={[styles.input, { paddingRight: 44 }]}
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              placeholderTextColor="#aaa"
              secureTextEntry={!showPassword}
            />

            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowPassword((s) => !s)}
            >
              <Ionicons
                name={showPassword ? "eye" : "eye-off"}
                size={22}
                color="#615C5C"
              />
            </TouchableOpacity>
          </View>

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

        <TouchableOpacity
          style={styles.signUpView}
          onPress={() => router.push("/ShopkeeperRegister")}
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

  inputContainer: { position: "relative" },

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

  loginButton: {
    backgroundColor: "#004AAD",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 25,
    justifyContent: "center",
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
    marginBottom: 30,
  },

  signUpText: {
    color: "#004AAD",
    fontSize: 14,
    fontWeight: "bold",
  },
});
