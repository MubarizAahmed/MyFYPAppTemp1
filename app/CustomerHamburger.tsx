import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { useAuth } from "../context/AuthContext";

export default function CustomerHamburger() {
  const router = useRouter();
  const { user, logout } = useAuth();

  // --- Logout Functionality ---
  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Logout", 
          style: "destructive", 
          onPress: async () => {
            try {
              // 1. Session expire karein
              await logout();
              
              // 2. Login/Start page par redirect karein
              router.replace("/StartingPage"); 
            } catch (error) {
              console.error("Logout failed", error);
              Alert.alert("Error", "Failed to logout. Please try again.");
            }
          }
        }
      ]
    );
  };

  const menuItems = [
    { 
      label: "Profile", 
      icon: "person-outline", 
      action: () => router.push("/CustomerProfile") 
    },
    { 
      label: "Service History", 
      icon: "time-outline", 
      action: () => router.push("/CustomerHamburger") 
    },
    { 
      label: "Settings", 
      icon: "settings-outline", 
      action: () => router.push("/CustomerSettings") 
    },
  ];

  return (
    <View style={styles.container}>
      {/* --- Header --- */}
      <View style={styles.header}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity 
              style={styles.backBtn} 
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={28} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Menu</Text>
          </View>
        </SafeAreaView>
      </View>

      {/* --- User Info Card --- */}
      <View style={styles.userInfoContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
          </Text>
        </View>
        <View>
            <Text style={styles.userName}>{user?.name || "User Name"}</Text>
            <Text style={styles.userPhone}>{user?.phone || "0300-1234567"}</Text>
        </View>
      </View>

      {/* --- Menu Options --- */}
      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.menuItem} 
            onPress={item.action}
          >
            <View style={styles.menuItemLeft}>
              <Ionicons name={item.icon as any} size={24} color="#333" />
              <Text style={styles.menuItemText}>{item.label}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>
        ))}

        {/* --- Logout Option --- */}
        <TouchableOpacity style={styles.logoutItem} onPress={handleLogout}>
            <View style={styles.menuItemLeft}>
              <Ionicons name="log-out-outline" size={24} color="#D32F2F" />
              <Text style={styles.logoutText}>Logout</Text>
            </View>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  
  // Header Styles
  header: {
    backgroundColor: "#0A62B4",
    paddingBottom: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  safeArea: {
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  backBtn: {
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },

  // User Info Styles
  userInfoContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    margin: 20,
    padding: 20,
    borderRadius: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#E6F0FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
    borderWidth: 1,
    borderColor: "#0A62B4",
  },
  avatarText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0A62B4",
  },
  userName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  userPhone: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },

  // Menu Styles
  menuContainer: {
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 1,
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  menuItemText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  
  // Logout Specific Styles
  logoutItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFEBEE", // Light Red Background
    padding: 18,
    borderRadius: 12,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#FFCDD2",
  },
  logoutText: {
    fontSize: 16,
    color: "#D32F2F", // Red Text
    fontWeight: "bold",
  },
});