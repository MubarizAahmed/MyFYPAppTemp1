import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import socket from "../services/socket";

const API_URL = "http://192.168.18.9:5000";

export default function ChatScreen() {
  const { shopId, shopName, customerId: paramCustomerId } = useLocalSearchParams();
  const insets = useSafeAreaInsets();

  // Nayi State: Asli logged-in user ki details ke liye
  const [myUserId, setMyUserId] = useState<string | null>(null);
  const [myName, setMyName] = useState<string>("");
  const [isLoadingUser, setIsLoadingUser] = useState(true);

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const flatListRef = useRef<FlatList>(null);

  /* ================= GET LOGGED IN USER DATA ================= */
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const storedId = await AsyncStorage.getItem("userId");
        const storedName = await AsyncStorage.getItem("userName");

        if (storedId) setMyUserId(storedId);
        if (storedName) setMyName(storedName);
      } catch (error) {
        console.log("Error fetching user from storage:", error);
      } finally {
        setIsLoadingUser(false);
      }
    };

    fetchUserData();
  }, []);

  // Room ID Logic:
  // Agar list se chat open hui hai (shopkeeper) toh paramCustomerId hoga
  // Agar map se dukan khol ke chat ki hai (customer) toh wo myUserId hoga
  const actualCustomerId = paramCustomerId || myUserId; 
  
  // Asli Room ID bane gi! (e.g., room_umerID_shopID)
  const roomId = actualCustomerId && shopId ? `room_${actualCustomerId}_${shopId}` : null;

  /* ================= JOIN ROOM & SOCKET ================= */
  useEffect(() => {
    if (!roomId || !myUserId) return;

    console.log("Joining room:", roomId);
    socket.emit("join_room", roomId);

    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
      setTimeout(() => { flatListRef.current?.scrollToEnd({ animated: true }); }, 100);
    });

    return () => { socket.off("receive_message"); };
  }, [roomId, myUserId]);

  /* ================= LOAD OLD MESSAGES ================= */
  useEffect(() => {
    if (!roomId || !myUserId) return;

    const loadOldMessages = async () => {
      try {
        const res = await fetch(`${API_URL}/api/messages/${roomId}`);
        const data = await res.json();
        setMessages(data);
        setTimeout(() => { flatListRef.current?.scrollToEnd({ animated: false }); }, 300);
      } catch (error) {
        console.log("Error loading messages:", error);
      }
    };
    loadOldMessages();
  }, [roomId, myUserId]);

  /* ================= SEND MESSAGE ================= */
  const sendMessage = () => {
    if (!message.trim() || !myUserId || !roomId) return;

    const msgData = {
      roomId: roomId,
      sender: myUserId, // Asli ID jayegi (customer ya shopkeeper jo bhi login ho)
      senderName: myName, // Asli naam jayega (Mubeen hardcoded khtam)
      receiver: myUserId === actualCustomerId ? shopId : actualCustomerId, 
      text: message,
      time: new Date().toISOString(),
    };

    socket.emit("send_message", msgData);
    setMessages((prev) => [...prev, msgData]);
    setMessage("");

    setTimeout(() => { flatListRef.current?.scrollToEnd({ animated: true }); }, 100);
  };

  /* ================= RENDER ITEM ================= */
  const renderItem = ({ item }: any) => {
    const isMe = item.sender === myUserId;

    return (
      <View style={[styles.messageWrapper, isMe ? styles.messageWrapperRight : styles.messageWrapperLeft]}>
        <View style={[styles.messageBubble, isMe ? styles.myMessage : styles.otherMessage]}>
          <Text style={[styles.messageText, isMe ? styles.myMessageText : styles.otherMessageText]}>
            {item.text}
          </Text>
        </View>
      </View>
    );
  };

  /* ================= MAIN RENDER ================= */
  if (isLoadingUser) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#0A62B4" />
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F2F4F7" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={80}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{shopName || "Chat"}</Text>
        </View>

        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(_, i) => i.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 12, paddingBottom: 10 }}
        />

        <View style={[styles.inputContainer, { paddingBottom: insets.bottom + 8 }]}>
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Type a message..."
            style={styles.input}
          />
          <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
            <Text style={{ color: "white", fontWeight: "bold" }}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  header: { backgroundColor: "#0A62B4", paddingTop: 15, paddingBottom: 15, alignItems: "center", elevation: 5 },
  headerTitle: { color: "white", fontSize: 18, fontWeight: "700" },
  messageWrapper: { width: "100%", marginVertical: 4, flexDirection: "row" },
  messageWrapperRight: { justifyContent: "flex-end" },
  messageWrapperLeft: { justifyContent: "flex-start" },
  messageBubble: { padding: 12, borderRadius: 16, maxWidth: "80%", elevation: 1 },
  myMessage: { backgroundColor: "#0A62B4", borderBottomRightRadius: 4, marginLeft: 40 },
  otherMessage: { backgroundColor: "#E4E7EB", borderBottomLeftRadius: 4, marginRight: 40 },
  messageText: { fontSize: 15 },
  myMessageText: { color: "#FFFFFF" },
  otherMessageText: { color: "#000000" },
  inputContainer: { flexDirection: "row", paddingHorizontal: 10, paddingTop: 8, backgroundColor: "white", borderTopWidth: 1, borderColor: "#ddd", alignItems: "center" },
  input: { flex: 1, borderWidth: 1, borderColor: "#ddd", borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, marginRight: 8, backgroundColor: "#F9F9F9" },
  sendBtn: { backgroundColor: "#0A62B4", paddingHorizontal: 18, paddingVertical: 10, justifyContent: "center", borderRadius: 20 },
});