import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "../context/AuthContext";
import MapScreen from "./MapScreen";

const { width } = Dimensions.get("window");
const cardWidth = (width - 40 - 15) / 2;

export default function HomeMap() {
  const { user } = useAuth();
  const router = useRouter();

  const services = [
    { name: "Motor Repair", icon: "construct" },
    { name: "Wiring", icon: "git-network" },
    { name: "Solar/Inverter", icon: "sunny" },
    { name: "Generator Repair", icon: "power" },
    { name: "General Visit", icon: "briefcase" },
  ];

  return (
    <View style={styles.container}>
      {/* 🔵 HEADER */}
      <View style={styles.header}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity
              style={styles.menuBtn}
              onPress={() => router.push("/CustomerHamburger")}
            >
              <Ionicons name="menu" size={28} color="#fff" />
            </TouchableOpacity>

            <View>
              <Text style={styles.welcome}>Welcome!</Text>
              <Text style={styles.findMe}>{user?.name || "Guest"}</Text>
            </View>
          </View>
        </SafeAreaView>
      </View>

      {/* 🗺 MAP */}
      <View style={{ height: 420, width: "100%" }}>
        <MapScreen />
      </View>

      {/* 🔧 SERVICES */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 60 }}
      >
        <Text style={styles.sectionTitle}>Our Services</Text>

        <View style={styles.servicesContainer}>
          {services.map((service, i) => (
            <TouchableOpacity
              key={i}
              style={styles.serviceCard}
              onPress={() =>
                router.push({
                  pathname: "/ServiceShops",
                  params: { service: service.name },
                })
              }
            >
              <Ionicons
                name={service.icon as any}
                size={30}
                color="#0A62B4"
              />
              <Text style={styles.serviceText}>{service.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

/* ===================== STYLES ===================== */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    backgroundColor: "#0A62B4",
    paddingBottom: 18,
  },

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
  findMe: { fontSize: 20, fontWeight: "700", color: "#fff", marginTop: 3 },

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
});
