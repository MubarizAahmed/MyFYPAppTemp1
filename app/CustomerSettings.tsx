import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "../context/AuthContext";
import apiClient from "../lib/api";

export default function CustomerSettings() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const [phone, setPhone] = useState(user?.phone || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  /* ================= UPDATE PHONE + FORCE LOGOUT ================= */

  const updatePhone = async () => {
    if (!phone) {
      Alert.alert("Error", "Phone number cannot be empty");
      return;
    }

    try {
      setLoading(true);

      await apiClient.put("/profile", { phone });

      Alert.alert(
        "Phone Updated",
        "For security reasons, please log in again.",
        [
          {
            text: "OK",
            onPress: async () => {
              await logout();
              router.replace("/CustomerLogin");
            },
          },
        ],
        { cancelable: false }
      );
    } catch (err: any) {
      Alert.alert(
        "Error",
        err.response?.data?.message || "Failed to update phone number"
      );
    } finally {
      setLoading(false);
    }
  };

  /* ================= UPDATE PASSWORD + FORCE LOGOUT ================= */

  const updatePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert("Error", "Please fill all password fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      await apiClient.put("/password", {
        currentPassword,
        newPassword,
      });

      Alert.alert(
        "Password Changed",
        "For security reasons, please log in again.",
        [
          {
            text: "OK",
            onPress: async () => {
              await logout();
              router.replace("/CustomerLogin");
            },
          },
        ],
        { cancelable: false }
      );
    } catch (err: any) {
      Alert.alert(
        "Error",
        err.response?.data?.message || "Failed to change password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* 🔵 HEADER */}
      <View style={styles.header}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={26} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Customer Settings</Text>
          </View>
        </SafeAreaView>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* 👤 PROFILE */}
        <Text style={styles.sectionTitle}>Profile</Text>
        <View style={styles.card}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.readOnly}>{user?.name}</Text>

          <Text style={styles.label}>Email</Text>
          <Text style={styles.readOnly}>{user?.email}</Text>
        </View>

        {/* 📞 PHONE */}
        <Text style={styles.sectionTitle}>Change Phone</Text>
        <View style={styles.card}>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <TouchableOpacity
            style={styles.saveBtn}
            onPress={updatePhone}
            disabled={loading}
          >
            <Text style={styles.saveText}>
              {loading ? "Updating..." : "Update Phone"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* 🔐 PASSWORD */}
        <Text style={styles.sectionTitle}>Change Password</Text>
        <View style={styles.card}>
          <TextInput
            style={styles.input}
            placeholder="Current Password"
            secureTextEntry
            value={currentPassword}
            onChangeText={setCurrentPassword}
          />

          <TextInput
            style={styles.input}
            placeholder="New Password"
            secureTextEntry
            value={newPassword}
            onChangeText={setNewPassword}
          />

          <TextInput
            style={styles.input}
            placeholder="Confirm New Password"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          <TouchableOpacity
            style={styles.saveBtn}
            onPress={updatePassword}
            disabled={loading}
          >
            <Text style={styles.saveText}>
              {loading ? "Updating..." : "Update Password"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: { backgroundColor: "#0A62B4", paddingBottom: 18 },

  safeArea: {
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },

  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },

  headerTitle: { fontSize: 18, fontWeight: "700", color: "#fff" },

  content: { padding: 20, paddingBottom: 40 },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
    marginTop: 20,
  },

  card: {
    backgroundColor: "#F4F6F8",
    padding: 15,
    borderRadius: 12,
  },

  label: { fontSize: 12, color: "#666", marginTop: 10 },

  readOnly: { fontSize: 14, fontWeight: "600", marginTop: 4 },

  input: {
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 10,
  },

  saveBtn: {
    backgroundColor: "#0A62B4",
    marginTop: 15,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  saveText: { color: "#fff", fontWeight: "700" },
});
