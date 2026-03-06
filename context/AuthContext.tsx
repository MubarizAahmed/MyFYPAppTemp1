import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Location from "expo-location";
import React, { createContext, useContext, useEffect, useState } from "react";
import apiClient from "../lib/api";

/* ================= TYPES ================= */

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "customer" | "shopkeeper";
}

interface AuthContextType {
  user: User | null;
  role: "customer" | "shopkeeper" | null;
  isLoading: boolean;

  customerLogin: (phone: string, password: string) => Promise<void>;
  shopkeeperLogin: (phone: string, password: string) => Promise<void>;
  customerRegister: (
    fullName: string,
    email: string,
    phoneNumber: string,
    password: string
  ) => Promise<void>;
  logout: () => Promise<void>;
}

/* ================= CONTEXT ================= */

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

/* ================= PROVIDER ================= */

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<"customer" | "shopkeeper" | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /* ================= RESTORE SESSION ================= */

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const storedToken = await AsyncStorage.getItem("userToken");
        const storedUser = await AsyncStorage.getItem("userData");
        const storedRole = await AsyncStorage.getItem("userRole");

        if (storedToken && storedUser && storedRole) {
          // attach token to axios globally
          apiClient.defaults.headers.common[
            "Authorization"
          ] = `Bearer ${storedToken}`;

          setUser(JSON.parse(storedUser));
          setRole(storedRole as "customer" | "shopkeeper");
        }
      } catch (error) {
        console.log("Session restore failed", error);
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  /* ================= UNIVERSAL LOGIN ================= */

  const performLogin = async (
    phone: string,
    password: string,
    expectedRole: "customer" | "shopkeeper"
  ) => {
    try {
      const response = await apiClient.post("/login", { phone, password });

      const { token, user } = response.data;

      if (!token || !user) {
        throw new Error("Invalid server response");
      }

      // ROLE CHECK (VERY IMPORTANT)
      if (user.role !== expectedRole) {
        throw new Error(`This is not a ${expectedRole} account`);
      }

      // Save token & data
      await AsyncStorage.setItem("userToken", token);
      await AsyncStorage.setItem("userData", JSON.stringify(user));
      await AsyncStorage.setItem("userRole", user.role);
      
      // 👈 NAYA CODE: Chat Screen ke liye ID aur Name save kar rahe hain
      // Note: MongoDB ID aksar `_id` hoti hai, isliye fallback lagaya hai
      await AsyncStorage.setItem("userId", user._id || user.id);
      await AsyncStorage.setItem("userName", user.name);

      // attach token globally for future API calls
      apiClient.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${token}`;

      setUser(user);
      setRole(user.role);

    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Login failed";
      throw new Error(message);
    }
  };

  /* ================= CUSTOMER LOGIN ================= */

  const customerLogin = async (phone: string, password: string) => {
    await performLogin(phone, password, "customer");
  };

  /* ================= SHOPKEEPER LOGIN ================= */

  const shopkeeperLogin = async (phone: string, password: string) => {

    // 1️⃣ Ask location permission
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      throw new Error("Location permission is required for shopkeepers");
    }

    // 2️⃣ Get real GPS
    const location = await Location.getCurrentPositionAsync({});

    const latitude = location.coords.latitude;
    const longitude = location.coords.longitude;

    console.log("📍 Sending shop GPS:", latitude, longitude);

    // 3️⃣ Send login request
    const response = await apiClient.post("/login", {
      phone,
      password,
      latitude,
      longitude
    });

    const token = response.data.token;
    const user = response.data.user;
    const shopId = response.data.shopId;

    if (!token || !user) {
      throw new Error("Shopkeeper login failed");
    }

    /* 🔴 THIS WAS THE MISSING STEP */
    // Attach token to axios for ALL future protected routes
    apiClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    // Save auth data
    await AsyncStorage.setItem("userToken", token);
    await AsyncStorage.setItem("userData", JSON.stringify(user));
    await AsyncStorage.setItem("userRole", "shopkeeper");

    // 👈 NAYA CODE: Shopkeeper ka ID aur Name bhi save kar rahe hain chat ke liye
    await AsyncStorage.setItem("userId", user._id || user.id);
    await AsyncStorage.setItem("userName", user.name);

    // Save shopId
    if (shopId) {
      await AsyncStorage.setItem("shopId", shopId);
      console.log("🏪 Shop ID stored:", shopId);
    }

    setUser(user);
    setRole("shopkeeper");
  };

  /* ================= REGISTER ================= */

  const customerRegister = async (
    fullName: string,
    email: string,
    phoneNumber: string,
    password: string
  ) => {
    try {
      await apiClient.post("/register", {
        name: fullName,
        email,
        phone: phoneNumber,
        password,
      });
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        "Registration failed";
      throw new Error(message);
    }
  };

  /* ================= LOGOUT ================= */

  const logout = async () => {
    // 👈 NAYA CODE: Logout karte waqt userId aur userName bhi delete karna hai
    await AsyncStorage.multiRemove([
      "userToken", 
      "userData", 
      "userRole", 
      "shopId", 
      "userId", 
      "userName"
    ]);

    delete apiClient.defaults.headers.common["Authorization"];

    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isLoading,
        customerLogin,
        shopkeeperLogin,
        customerRegister,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

/* ================= HOOK ================= */

export const useAuth = () => useContext(AuthContext);