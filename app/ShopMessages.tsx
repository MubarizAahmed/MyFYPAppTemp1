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

      // Duplicate rooms ko filter karne ke liye taake 1 chat list mein 1 hi dafa aaye
      const uniqueChats = [];
      const map = new Map();
      
      // Latest message pehle dikhane ke liye reverse kar rahe hain
      for (const item of data.reverse()) {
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
    // 👈 NAYA LOGIC: Room ID ko sahi se break karna
    const parts = item.roomId.split("_");
    
    // Nayi MongoDB ID format: room_customerId_shopId
    let custId = parts[1]; 
    let shpId = parts[2]; 

    // Agar ghalti se purana data (room_customer_001_shop123) aa jaye toh app crash na ho
    if (parts.length === 4) {
      custId = `${parts[1]}_${parts[2]}`;
      shpId = parts[3];
    }

    const dispName = item.senderName && item.senderName !== "Customer" 
                     ? item.senderName 
                     : "Customer";

    router.push({
      pathname: "/ChatScreen",
      params: {
        shopId: shpId,
        shopName: dispName, // Customer ka naam ChatScreen ke top par bhejna
        customerId: custId,
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Customer Chats</Text>

      <FlatList
        data={conversations}
        keyExtractor={(item, index) => item._id || index.toString()}
        renderItem={({ item }) => {
          
          // List mein naam show karne ka logic
          const displayName = item.senderName && item.senderName !== "Customer" 
                              ? item.senderName 
                              : "Unknown Customer";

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
  customerName: { fontSize: 16, fontWeight: "700", color: "#333" },
  lastMessage: { marginTop: 6, color: "#666" },
});