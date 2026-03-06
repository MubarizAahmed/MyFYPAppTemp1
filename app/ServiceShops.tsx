// app/ServiceShops.tsx

import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

/* ================= DUMMY SHOPS ================= */

const MOCK_SHOPS = [
  { id: "1", name: "Ali Electric Works", rating: 4.5 },
  { id: "2", name: "Karachi Motor Repair", rating: 4.2 },
  { id: "3", name: "Solar Tech Solutions", rating: 4.8 },
];

export default function ServiceShops() {
  const router = useRouter();
  const { service } = useLocalSearchParams<{ service?: string }>();

  return (
    <View style={styles.container}>
      {/* 🔵 HEADER */}
      <View style={styles.header}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={26} color="#fff" />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>
              {service || "Service"}
            </Text>
          </View>
        </SafeAreaView>
      </View>

      {/* 🏪 SHOP LIST */}
      <View style={styles.content}>
        <Text style={styles.subtitle}>Available Shops</Text>

        {MOCK_SHOPS.map((shop) => (
          <TouchableOpacity
            key={shop.id}
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/ShopProfile" as any, // ✅ FIXED
                params: {
                  shopId: shop.id,
                  shopName: shop.name,
                  service: service ?? "Service Inquiry",
                },
              })
            }
          >
            <Text style={styles.shopName}>{shop.name}</Text>
            <Text style={styles.rating}>⭐ {shop.rating}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

/* ================= STYLES ================= */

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
    gap: 15,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#F4F6F8",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },

  shopName: {
    fontSize: 16,
    fontWeight: "600",
  },

  rating: {
    marginTop: 5,
    color: "#555",
  },
});
