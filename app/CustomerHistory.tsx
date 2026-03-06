import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const MOCK_HISTORY = [
  { id: "1", service: "Motor Repair", shop: "Ali Electric", date: "12 May" },
  { id: "2", service: "Wiring", shop: "Karachi Wiring", date: "2 June" },
];

export default function CustomerHistory() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Service History</Text>
      </View>

      {MOCK_HISTORY.map(item => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.service}>{item.service}</Text>
          <Text>{item.shop}</Text>
          <Text style={styles.date}>{item.date}</Text>
        </View>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 20,
  },
  title: { fontSize: 18, fontWeight: "700" },
  card: {
    backgroundColor: "#F4F6F8",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },
  service: { fontWeight: "700" },
  date: { fontSize: 12, color: "#666", marginTop: 4 },
});
