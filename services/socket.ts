import { io } from "socket.io-client";

const SOCKET_URL = "http://192.168.18.9:5000";

console.log("Attempting socket connection to:", SOCKET_URL);

const socket = io(SOCKET_URL, {
  transports: ["websocket"],
  reconnection: true,
  reconnectionAttempts: 5,
  timeout: 10000,
});

socket.on("connect", () => {
  console.log("✅ SOCKET CONNECTED:", socket.id);
});

socket.on("connect_error", (err) => {
  console.log("❌ SOCKET CONNECTION ERROR:", err.message);
});

socket.on("disconnect", () => {
  console.log("⚠️ SOCKET DISCONNECTED");
});

export default socket;
