import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function ShopkeeperRegister() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [shopName, setShopName] = useState("");
  const [shopAddress, setShopAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [locLoading, setLocLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Get Location
  const handleGetLocation = async () => {
    setLocLoading(true);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Allow location access to register your shop.');
        setLocLoading(false);
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      setLocation({
        lat: loc.coords.latitude,
        lng: loc.coords.longitude
      });
      Alert.alert("Success", "Location captured successfully!");
    } catch (error) {
      Alert.alert("Error", "Could not fetch location.");
    } finally {
      setLocLoading(false);
    }
  };

  const handleCreateAccount = async () => {
    if (loading) return;
    setLoading(true);

    if (!fullName || !shopName || !shopAddress || !phoneNumber || !password) {
      Alert.alert("Error", "Please fill in all required fields.");
      setLoading(false);
      return;
    }

    if (!location) {
        Alert.alert("Location Required", "Please click 'Detect Shop Location'.");
        setLoading(false);
        return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      setLoading(false);
      return;
    }

    // Phone Number Cleaning (Remove spaces/dashes)
    const cleanPhone = phoneNumber.replace(/\D/g, ''); // 0300-123 becomes 0300123

    try {
      console.log("Sending Data:", { cleanPhone, fullName, shopName }); // Debug log

      // ⚠️ IMPORTANT: Check your IP Address in CMD -> ipconfig
      // Agar emulator hai to 192.168... sahi hai, agar real device hai to same wifi par connect karein
      const response = await fetch(
        "http://192.168.18.9:5000/api/auth/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: fullName,
            shopName: shopName,
            address: shopAddress,
            phone: cleanPhone, // Clean phone number bhejein
            email: email || undefined,
            password,
            role: "shopkeeper",
            latitude: location.lat,
            longitude: location.lng
          }),
        }
      );

      const data = await response.json();
      console.log("Response:", data); // Response check karein console mein

      if (response.ok) {
        Alert.alert("Success", "Shop registered successfully!", [
          { text: "Login Now", onPress: () => router.replace("/ShopkeeperLogin") }
        ]);
      } else {
        Alert.alert("Signup Failed", data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Network Error:", error);
      Alert.alert("Network Error", "Check your internet or IP address.");
    } finally {
      setLoading(false);
    }
  };

  // UI remains same, just logic updated above
  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color="#004AAD" />
      </TouchableOpacity>

      <ScrollView style={styles.scrollView} contentContainerStyle={{ paddingTop: 80, paddingBottom: 50 }}>
        <View style={styles.form}>
          <Text style={styles.title}>Register Your Shop</Text>
          <Text style={styles.subtitle}>Create account to get customers nearby</Text>

           <Text style={styles.label}>Owner Full Name</Text>
           <TextInput style={styles.input} value={fullName} onChangeText={setFullName} placeholder="Owner Name" />

           <Text style={[styles.label, { marginTop: 15 }]}>Shop Name (Business Name)</Text>
           <TextInput style={styles.input} value={shopName} onChangeText={setShopName} placeholder="e.g. Ali Electronics" />

           <Text style={[styles.label, { marginTop: 15 }]}>Shop Address (Area)</Text>
           <TextInput style={styles.input} value={shopAddress} onChangeText={setShopAddress} placeholder="e.g. Phase 2, DHA" />

          {/* Location Button */}
          <Text style={[styles.label, { marginTop: 15 }]}>Shop GPS Location</Text>
          <TouchableOpacity 
            style={[styles.locationBtn, location ? styles.locationBtnActive : {}]} 
            onPress={handleGetLocation}
          >
            {locLoading ? (
                <ActivityIndicator color="#004AAD" />
            ) : (
                <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8}}>
                    <Ionicons name={location ? "checkmark-circle" : "location"} size={20} color={location ? "green" : "#004AAD"} />
                    <Text style={{color: location ? "green" : "#004AAD", fontWeight: 'bold'}}>
                        {location ? "Location Captured" : "Detect Current Location"}
                    </Text>
                </View>
            )}
          </TouchableOpacity>

           <Text style={[styles.label, { marginTop: 15 }]}>Phone Number</Text>
           <TextInput 
             style={styles.input} 
             value={phoneNumber} 
             onChangeText={setPhoneNumber} 
             keyboardType="phone-pad" 
             placeholder="03xxxxxxxxx" 
           />

           <Text style={[styles.label, { marginTop: 15 }]}>Email (Optional)</Text>
           <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" placeholder="Email" />

           <Text style={[styles.label, { marginTop: 15 }]}>Password</Text>
           <View style={styles.inputContainer}>
            <TextInput style={[styles.input, { paddingRight: 44 }]} value={password} onChangeText={setPassword} secureTextEntry={!showPassword} placeholder="Password" />
            <TouchableOpacity style={styles.eyeButton} onPress={() => setShowPassword(!showPassword)}>
              <Ionicons name={showPassword ? "eye" : "eye-off"} size={22} color="#615C5C" />
            </TouchableOpacity>
           </View>

           <Text style={[styles.label, { marginTop: 15 }]}>Confirm Password</Text>
           <View style={styles.inputContainer}>
            <TextInput style={[styles.input, { paddingRight: 44 }]} value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry={!showConfirmPassword} placeholder="Confirm Password" />
            <TouchableOpacity style={styles.eyeButton} onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
              <Ionicons name={showConfirmPassword ? "eye" : "eye-off"} size={22} color="#615C5C" />
            </TouchableOpacity>
           </View>

          <TouchableOpacity style={styles.createButton} onPress={handleCreateAccount} disabled={loading}>
            <Text style={styles.createButtonText}>{loading ? "Registering..." : "Register Shop"}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  scrollView: { flex: 1, backgroundColor: "#FFFFFF" },
  backButton: { position: "absolute", top: 40, left: 20, zIndex: 10, backgroundColor: "#FFF", borderRadius: 20, padding: 5, elevation: 3 },
  form: { marginHorizontal: 30, marginBottom: 20 },
  title: { color: "#004AAD", fontSize: 22, fontWeight: "bold", marginBottom: 8 },
  subtitle: { color: "#615C5C", fontSize: 14, marginBottom: 20 },
  label: { color: "#615C5C", fontSize: 14, fontWeight: "bold", marginBottom: 7 },
  input: { borderColor: "#615C5C", borderWidth: 1, paddingVertical: 12, paddingHorizontal: 15, borderRadius: 6, fontSize: 14, color: "#262626" },
  inputContainer: { position: "relative" },
  eyeButton: { position: "absolute", right: 12, top: 12 },
  createButton: { backgroundColor: "#004AAD", paddingVertical: 16, borderRadius: 8, marginTop: 25, alignItems: "center" },
  createButtonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "bold" },
  locationBtn: { borderWidth: 1, borderColor: '#004AAD', borderStyle: 'dashed', borderRadius: 8, padding: 15, backgroundColor: '#F0F8FF', alignItems: 'center' },
  locationBtnActive: { borderColor: 'green', backgroundColor: '#E8F5E9', borderStyle: 'solid' }
});