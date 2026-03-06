import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useAuth } from "../context/AuthContext";

const { width } = Dimensions.get("window");
const cardWidth = (width - 40 - 15) / 2;

export default function ShopProfile() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);

  const actions = [
    { name: "Customer Chats", icon: "chatbubble-ellipses", screen: "/ShopMessages" },
    { name: "Service Requests", icon: "notifications", screen: "/ShopRequests" },
    { name: "Active Jobs", icon: "construct", screen: "/ShopJobs" },
    { name: "Earnings", icon: "cash", screen: "/ShopEarnings" },
  ];

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    router.replace("/ChooseCategory");
  };

  return (
    <View style={styles.container}>

      {/* ---------------- HAMBURGER MENU ---------------- */}
      {menuOpen && (
        <TouchableWithoutFeedback onPress={() => setMenuOpen(false)}>
          <View style={styles.overlay}>
            <TouchableWithoutFeedback>
              <View style={styles.drawer}>

                <Text style={styles.drawerTitle}>My Shop</Text>

                <MenuItem icon="home" text="Dashboard" onPress={() => setMenuOpen(false)} />

                <MenuItem
                  icon="chatbubble-ellipses"
                  text="Customer Chats"
                  onPress={() => {
                    setMenuOpen(false);
                    router.push("/ShopMessages");
                  }}
                />

                <MenuItem
                  icon="notifications"
                  text="Service Requests"
                  onPress={() => {
                    setMenuOpen(false);
                    router.push("//ShopRequests");
                  }}
                />

                <MenuItem
                  icon="construct"
                  text="Active Jobs"
                  onPress={() => {
                    setMenuOpen(false);
                    router.push("//ShopJobs");
                  }}
                />

                <View style={styles.divider} />

                <MenuItem
                  icon="person"
                  text="My Profile"
                  onPress={() => {
                    setMenuOpen(false);
                    router.push("//ShopSettings");
                  }}
                />

                <MenuItem
                  icon="lock-closed"
                  text="Change Password"
                  onPress={() => {
                    setMenuOpen(false);
                    router.push("//ChangePassword");
                  }}
                />

                <MenuItem
                  icon="log-out"
                  text="Logout"
                  danger
                  onPress={handleLogout}
                />

              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      )}

      {/* ---------------- HEADER ---------------- */}
      <View style={styles.header}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity style={styles.menuBtn} onPress={() => setMenuOpen(true)}>
              <Ionicons name="menu" size={28} color="#fff" />
            </TouchableOpacity>

            <View>
              <Text style={styles.welcome}>Welcome!</Text>
              <Text style={styles.shopName}>{user?.name || "Shopkeeper"}</Text>
            </View>
          </View>
        </SafeAreaView>
      </View>

      {/* ---------------- DASHBOARD ---------------- */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 80 }}
      >
        <Text style={styles.sectionTitle}>Shop Dashboard</Text>

        <View style={styles.servicesContainer}>
          {actions.map((item, i) => (
            <TouchableOpacity
              key={i}
              style={styles.serviceCard}
              onPress={() => router.push(item.screen as any)}
            >
              <Ionicons name={item.icon as any} size={32} color="#0A62B4" />
              <Text style={styles.serviceText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out" size={22} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

/* -------- MENU ITEM COMPONENT -------- */

const MenuItem = ({ icon, text, onPress, danger = false }: any) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <Ionicons name={icon} size={22} color={danger ? "#E74C3C" : "#0A62B4"} />
    <Text style={[styles.menuText, danger && { color: "#E74C3C" }]}>{text}</Text>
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
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 15,
  },

  menuBtn: { padding: 6 },

  welcome: { fontSize: 14, color: "#fff", opacity: 0.9 },

  shopName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    marginTop: 3,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 12,
  },

  servicesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 15,
  },

  serviceCard: {
    width: cardWidth,
    height: 110,
    backgroundColor: "#f8f8f8",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },

  serviceText: {
    marginTop: 8,
    fontWeight: "600",
    textAlign: "center",
  },

  logoutBtn: {
    marginTop: 30,
    backgroundColor: "#E74C3C",
    padding: 14,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  /* Drawer */
  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.3)",
    zIndex: 10,
    flexDirection: "row",
  },

  drawer: {
    width: 260,
    backgroundColor: "#fff",
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  drawerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#0A62B4",
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 14,
  },

  menuText: {
    fontSize: 16,
    fontWeight: "600",
  },

  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 12,
  },
});
