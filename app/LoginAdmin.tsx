import { Ionicons } from "@expo/vector-icons"; // ✅ Icon library
import { useRouter } from "expo-router"; // ✅ For navigation
import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function LoginAdmin() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* ✅ Back Arrow */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color="#004AAD" />
      </TouchableOpacity>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={{ paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.text2}>Welcome Back!</Text>
          <Text style={styles.text3}>
            Please fill in your phone number and password to login to your account.
          </Text>

          {/* Phone Number Field */}
          <View style={styles.column}>
            <Text style={styles.text4}>Phone Number</Text>
            <TextInput
              placeholder="Enter phone number"
              keyboardType="phone-pad"
              returnKeyType="next"
              style={styles.input}
              placeholderTextColor="#999"
            />
          </View>

          {/* Password Field */}
          <View style={styles.column2}>
            <Text style={styles.text6}>Password</Text>
            <TextInput
              placeholder="Enter password"
              secureTextEntry
              returnKeyType="done"
              style={styles.input}
              placeholderTextColor="#999"
            />
          </View>

          {/* Login Button */}
          <TouchableOpacity style={styles.view2}>
            <Text style={styles.text7}>Login</Text>
          </TouchableOpacity>

          {/* Sign Up Link */}
          <View style={styles.view3}>
            <Text style={styles.text8}>Don’t have an account? Sign up</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  scrollView: { flex: 1, backgroundColor: "#FFFFFF" },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 5,
    elevation: 3, // Android shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  text2: {
    color: "#004AAD",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 120,
    marginBottom: 12,
    marginLeft: 30,
  },
  text3: {
    color: "#615C5C",
    fontSize: 14,
    marginBottom: 20,
    marginLeft: 30,
    marginRight: 41,
  },
  column: { marginBottom: 15, marginHorizontal: 30 },
  column2: { marginBottom: 20, marginHorizontal: 30 },
  text4: { color: "#615C5C", fontSize: 14, fontWeight: "bold", marginBottom: 7 },
  text6: { color: "#615C5C", fontSize: 14, fontWeight: "bold", marginBottom: 7 },
  input: {
    borderColor: "#615C5C",
    borderWidth: 1,
    paddingVertical: 14,
    paddingLeft: 12,
    fontSize: 14,
    color: "#111",
    borderRadius: 2,
  },
  view2: {
    alignItems: "center",
    backgroundColor: "#004AAD",
    paddingVertical: 19,
    marginBottom: 19,
    marginHorizontal: 30,
    borderRadius: 5,
  },
  text7: { color: "#FFFFFF", fontSize: 14, fontWeight: "bold" },
 view3: { 
  alignSelf: "center", 
  marginBottom: 188, 
  paddingBottom: 1 
},
text8: { 
  color: "#004AAD", 
  fontSize: 14, 
  fontWeight: "bold", 
  textAlign: "center" 
},

});
