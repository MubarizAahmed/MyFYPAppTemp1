import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";

import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const API_URL = "http://192.168.18.9:5000";

export default function ShopMessages() {
  const router = useRouter();
  const [conversations, setConversations] = useState<any[]>([]);

  const loadChats = async () => {
    try {
      const token = await AsyncStorage.getItem("userToken");

      const shopRes = await fetch(`${API_URL}/api/shops/my-shop`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const shopData = await shopRes.json();

      if (!shopData.success) {
        console.log("No shop found for this shopkeeper");
        return;
      }

      const shopId = shopData.shopId;
      const res = await fetch(`${API_URL}/api/messages/shop/${shopId}`);
      const data = await res.json();

      // Duplicate rooms ko filter karne ke liye (taake ek hi customer 2 baar na aaye)
      const uniqueChats = [];
      const map = new Map();
      for (const item of data) {
        if (!map.has(item.roomId)) {
          map.set(item.roomId, true);
          uniqueChats.push(item);
        }
      }

      setConversations(uniqueChats);
    } catch (error) {
      console.log("Chat load error:", error);
    }
  };

  useEffect(() => {
    loadChats();
  }, []);

  const openChat = (item: any) => {
    const parts = item.roomId.split("_");
    const custId = `${parts[1]}_${parts[2]}`; 
    const shpId = parts[3]; 
    const dispName = item.senderName ? item.senderName : `Customer ${parts[2]}`;

    router.push({
      pathname: "/ChatScreen",
      params: {
        shopId: shpId,
        shopName: dispName, // 👈 Asli naam bhej rahe hain
        customerId: custId,
        senderId: shpId, 
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Customer Chats</Text>

      <FlatList
        data={conversations}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => {
          const parts = item.roomId.split("_");
          const customerNumber = parts[2]; 
          // 👈 Agar DB me naam hai to wo, warna Customer 001
          const displayName = item.senderName && item.senderName !== "Customer" 
                              ? item.senderName 
                              : `Customer ${customerNumber}`;

          return (
            <TouchableOpacity style={styles.chatCard} onPress={() => openChat(item)}>
              <Text style={styles.customerName}>
                {displayName}
              </Text>

              <Text style={styles.lastMessage} numberOfLines={1}>
                {item.text}
              </Text>
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 50 }}>
            No customer messages yet
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F6F8", paddingTop: 60, paddingHorizontal: 16 },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 20, color: "#0A62B4" },
  chatCard: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 3,
  },
  customerName: { fontSize: 16, fontWeight: "700" },
  lastMessage: { marginTop: 6, color: "#666" },
});