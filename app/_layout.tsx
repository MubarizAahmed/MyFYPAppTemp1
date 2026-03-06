import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { AuthProvider, useAuth } from "../context/AuthContext";

/* ---------------- AUTH GATE ---------------- */

function AuthGate() {
  const { user, role, isLoading } = useAuth();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    if (isLoading) return;

    const inAuthScreens =
      segments[0] === "CustomerLogin" ||
      segments[0] === "ShopkeeperLogin" ||
      segments[0] === "CustomerRegister" ||
      segments[0] === "ShopkeeperRegister" ||
      segments[0] === "ChooseCategory";

    if (!user && !inAuthScreens) {
      router.replace("/ChooseCategory");
      return;
    }

    if (user && role === "customer") {
      router.replace("/HomeMap");
      return;
    }

    if (user && role === "shopkeeper") {
      router.replace("/ShopkeeperProfile");
      return;
    }
  }, [user, role, isLoading]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}

/* ---------------- ROOT LAYOUT ---------------- */

export default function RootLayout() {
  return (
    <AuthProvider>
      <AuthGate />
    </AuthProvider>
  );
}
