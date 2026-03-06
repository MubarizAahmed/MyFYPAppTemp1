import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "../context/AuthContext";

export default function CustomerProfile() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [image, setImage] = useState<string | null>(null);

  /* 📸 PICK IMAGE */
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission required to access gallery");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.6,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  /* 🔐 LOGOUT */
  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/CustomerLogin");
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* 🔵 HEADER */}
      <View style={styles.header}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={26} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>My Profile</Text>
          </View>
        </SafeAreaView>
      </View>

      {/* 👤 PROFILE */}
      <View style={styles.profile}>
        <TouchableOpacity onPress={pickImage} style={styles.avatarWrapper}>
          {image ? (
            <Image source={{ uri: image }} style={styles.avatar} />
          ) : (
            <View style={styles.placeholder}>
              <Ionicons name="person" size={50} color="#999" />
            </View>
          )}
          <Text style={styles.changePhoto}>Change Photo</Text>
        </TouchableOpacity>

        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      {/* ⚙ OPTIONS */}
      <View style={styles.card}>
        <ProfileItem
          icon="settings"
          text="Settings"
          onPress={() => router.push("/CustomerSettings")}
        />
        <ProfileItem
          icon="time"
          text="Service History"
          onPress={() => router.push("/CustomerHistory")}
        />
        <ProfileItem
          icon="log-out"
          text="Logout"
          danger
          onPress={handleLogout}
        />
      </View>
    </View>
  );
}

/* 🔹 PROFILE ITEM */
const ProfileItem = ({ icon, text, onPress, danger = false }: any) => (
  <TouchableOpacity style={styles.item} onPress={onPress}>
    <Ionicons
      name={icon}
      size={22}
      color={danger ? "#E74C3C" : "#0A62B4"}
    />
    <Text style={[styles.itemText, danger && { color: "#E74C3C" }]}>
      {text}
    </Text>
  </TouchableOpacity>
);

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
    padding: 20,
  },

  headerTitle: { fontSize: 18, fontWeight: "700", color: "#fff" },

  profile: {
    alignItems: "center",
    marginTop: 30,
  },

  avatarWrapper: {
    alignItems: "center",
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },

  placeholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#EAEAEA",
    justifyContent: "center",
    alignItems: "center",
  },

  changePhoto: {
    marginTop: 6,
    fontSize: 12,
    color: "#0A62B4",
  },

  name: { fontSize: 18, fontWeight: "700", marginTop: 10 },
  email: { fontSize: 14, color: "#666" },

  card: {
    margin: 20,
    backgroundColor: "#F4F6F8",
    borderRadius: 12,
    padding: 10,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
  },

  itemText: { fontSize: 15, fontWeight: "600" },
});
