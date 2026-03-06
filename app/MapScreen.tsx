// ...existing code...
import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import MapView, {
  Marker,
  PROVIDER_GOOGLE,
  Region
} from "react-native-maps";

const LATITUDE_DELTA = 0.05;
const LONGITUDE_DELTA = 0.05;

// Shop Interface
interface Shop {
    _id: string;
    name: string;
    latitude: number;
    longitude: number;
    phone?: string;
    address?: string;
    rating?: number;
    status?: string;
    distance?: string;
    service?: string;
}

interface MapScreenProps {
    shops?: Shop[];
}

export default function MapScreen({ shops: initialShops = [] }: MapScreenProps) {
  const router = useRouter();
  const mapRef = useRef<MapView>(null);

  const [currentLocation, setCurrentLocation] = useState<Region | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  const [searchRadius, setSearchRadius] = useState(5000);
  
  // Real Backend Shops Store karne ke liye State
  const [nearbyShops, setNearbyShops] = useState<Shop[]>(initialShops);

  // Agar parent se props change hon, to state update karein
  useEffect(() => {
    if (initialShops.length > 0) {
        setNearbyShops(initialShops);
    }
  }, [initialShops]);

  // 📍 GET USER LOCATION & FETCH SHOPS
  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          Alert.alert("Permission Denied", "Location permission is required.");
          setDefaultLocation();
          return;
        }

        const loc = await Location.getCurrentPositionAsync({});
        const { latitude, longitude } = loc.coords;

        const region = {
          latitude,
          longitude,
          latitudeDelta: LATITUDE_DELTA,
          longitudeDelta: LONGITUDE_DELTA,
        };

        setCurrentLocation(region);
        
        // Location milne ke baad Backend se shops mangwao
        fetchNearbyShops(latitude, longitude);

      } catch (error) {
        console.error("Location Error:", error);
        setDefaultLocation();
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // 🌐 FUNCTION TO FETCH REAL SHOPS FROM BACKEND
  const fetchNearbyShops = async (lat: number, lng: number) => {
      try {
          // ⚠️ IMPORTANT: Update IP_ADDRESS to your dev machine IP reachable from device/emulator.
          // For Android emulator use 10.0.2.2, for Genymotion 10.0.3.2, for physical device use LAN IP (e.g. 192.168.x.x)
          const IP_ADDRESS = "192.168.18.9"; // <-- change if needed
          const distance = searchRadius ?? 10000;
          const API_URL = `http://${IP_ADDRESS}:5000/api/shops/nearby?longitude=${encodeURIComponent(lng)}&latitude=${encodeURIComponent(lat)}&distance=${encodeURIComponent(distance)}`;

          console.log("Fetching shops from:", API_URL);

          const response = await fetch(API_URL);

          if (!response.ok) {
             throw new Error(`Server error: ${response.status}`);
          }

          const text = await response.text();
          let data: any = null;

          try {
            data = text ? JSON.parse(text) : null;
          } catch (e) {
            console.warn("Non-JSON response from shops API:", text);
            data = null;
          }

          // Normalize different possible response shapes
          let items: any[] = [];
          if (Array.isArray(data)) {
            items = data;
          } else if (data && Array.isArray(data.shops)) {
            items = data.shops;
          } else if (data && Array.isArray(data.results)) {
            items = data.results;
          } else if (data && Array.isArray(data.data)) {
            items = data.data;
          } else {
            console.warn("Unexpected shops response shape:", data);
            items = [];
          }

          if (items.length === 0) {
            setNearbyShops([]);
            return;
          }

          const formattedShops = items.map((item: any) => ({
              _id: item._id || item.id || `${item.latitude}_${item.longitude}`,
              name: item.name || item.title || "Unnamed Shop",
              latitude: item.location?.coordinates?.[1] ?? item.latitude ?? 0,
              longitude: item.location?.coordinates?.[0] ?? item.longitude ?? 0,
              phone: item.phone,
              address: item.address?.area 
                ? `${item.address.street || ""}${item.address.street ? ", " : ""}${item.address.area}` 
                : item.address || "Unknown Location",
              rating: item.averageRating ?? item.rating ?? 0,
              status: item.isOpenNow ? "Open" : (item.status ?? "Closed"),
              distance: item.distanceInKm ? `${Number(item.distanceInKm).toFixed(1)} km` : (item.distance || ""),
              service: item.category || item.service || "Service"
          }));
          setNearbyShops(formattedShops);
      } catch (error) {
          console.error("Failed to fetch shops:", error);
          setNearbyShops([]);
      }
  };

  function setDefaultLocation() {
    setCurrentLocation({
      latitude: 24.8608,
      longitude: 67.0822,
      latitudeDelta: LATITUDE_DELTA,
      longitudeDelta: LONGITUDE_DELTA,
    });
    setLoading(false);
  }

  // 🎯 FOCUS SHOP & ANIMATE
  const focusShop = (lat: number, lng: number) => {
    mapRef.current?.animateToRegion(
      {
        latitude: lat,
        longitude: lng,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      },
      600
    );
  };

  // ➡ OPEN SHOP PROFILE
  const openShopProfile = (shop: Shop) => {
    router.push({
        pathname: "/ShopPublicProfile",
        params: { id: shop._id }


    });
  };

  const handleRefreshLocation = async () => {
      setLoading(true);
      try {
          const loc = await Location.getCurrentPositionAsync({});
          const { latitude, longitude } = loc.coords;
          const region = {
              latitude,
              longitude,
              latitudeDelta: LATITUDE_DELTA,
              longitudeDelta: LONGITUDE_DELTA,
          };
          setCurrentLocation(region);
          mapRef.current?.animateToRegion(region, 800);
          
          fetchNearbyShops(latitude, longitude);
      } catch (e) {
          console.error(e);
      } finally {
          setLoading(false);
      }
  };

  if (loading || !currentLocation) {
    return (
        <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#0A62B4" />
            <Text style={styles.loadingText}>Loading map...</Text>
        </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {/* 🗺 MAP */}
      <MapView
        ref={mapRef}
        style={{ flex: 1 }}
        provider={PROVIDER_GOOGLE}
        initialRegion={currentLocation}
        showsUserLocation
        showsMyLocationButton={false}
      >
        {/* 🏪 REAL SHOP MARKERS */}
        {nearbyShops.map((shop) => (
          <Marker
            key={shop._id}
            coordinate={{
              latitude: shop.latitude,
              longitude: shop.longitude,
            }}
            title={shop.name}
            description={shop.service || shop.address}
            onPress={() => {
                setSelectedShop(shop);
                focusShop(shop.latitude, shop.longitude);
            }}
            pinColor="#004AAD"
          />
        ))}
      </MapView>

      <TouchableOpacity style={styles.refreshBtn} onPress={handleRefreshLocation}>
        <Ionicons name="refresh" size={24} color="white" />
      </TouchableOpacity>

      {/* 🟦 BOTTOM SHOP CARDS */}
      <View style={styles.bottomContainer}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={nearbyShops}
            keyExtractor={(item) => item._id}
            contentContainerStyle={{ paddingHorizontal: 12 }}
            ListEmptyComponent={
                <View style={styles.emptyCard}>
                    <Text>No shops found nearby.</Text>
                </View>
            }
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.shopCard}
                activeOpacity={0.9}
                onPress={() => {
                  focusShop(item.latitude, item.longitude);
                  openShopProfile(item);
                }}
              >
                <Text style={styles.shopName}>{item.name}</Text>
                <Text style={styles.shopService}>{item.service || "General Services"}</Text>
                <View style={{flexDirection: 'row', justifyContent: 'space-between', marginTop: 5}}>
                    <Text style={{color: item.status === 'Open' ? 'green' : 'red', fontSize: 12}}>
                        {item.status}
                    </Text>
                    <Text style={styles.shopHint}>{item.distance}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  centerContainer: { flex: 1, alignItems: "center", justifyContent: "center" },
  loadingText: { marginTop: 10, color: "#555" },
  
  refreshBtn: {
    position: "absolute",
    top: 40,
    right: 20,
    backgroundColor: "#0A62B4",
    padding: 10,
    borderRadius: 25,
    elevation: 5,
    zIndex: 10,
  },

  bottomContainer: {
    position: "absolute",
    bottom: 20,
    width: "100%",
  },

  shopCard: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    width: 220,
    marginRight: 12,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  emptyCard: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    elevation: 6,
    alignSelf: "center",
  },

  shopName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0A62B4",
  },

  shopService: {
    fontSize: 13,
    color: "#555",
    marginTop: 4,
  },

  shopHint: {
    fontSize: 11,
    color: "#999",
    marginTop: 8,
  },
});