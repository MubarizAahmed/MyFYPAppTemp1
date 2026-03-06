import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

/* ---------- SHOP TYPE ---------- */
type Shop = {
  _id: string;
  name: string;
  shopName: string;
  address: string;
  phone: string;
};


export default function ShopPublicProfile() {

  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [shop, setShop] = useState<Shop | null>(null);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  if (!id) return;

  const loadShop = async () => {
    try {
      setLoading(true); // ⭐ ADD THIS

      const res = await fetch(`http://192.168.18.9:5000/api/shops/${id}`);
      const json = await res.json();

      console.log("SERVER SHOP DATA:", json.data);

      if (json.success && json.data) {
        setShop({
          _id: json.data._id,
          name: json.data.name,
          shopName: json.data.shopName,
          address: json.data.address,
          phone: json.data.phone
        });
      }

    } catch (err) {
      console.log("Fetch shop error:", err);
    } finally {
      setLoading(false);
    }
  };

  loadShop();

}, [id]);


  /* ---------- LOADING ---------- */
  if (loading || !shop) {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#0A62B4" />
    </View>
  );
}


  if (!shop) {
    return (
      <View style={styles.center}>
        <Text>Shop not found</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#F4F6F8" }}>

      {/* BLUE HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Shop Details</Text>
      </View>

      {/* SHOP CARD */}
      <View style={styles.card}>

        {/* Avatar */}
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {shop.shopName.charAt(0)}
          </Text>
        </View>

        <Text style={styles.shopName}>{shop.shopName}</Text>
        <Text style={styles.owner}>Owner: {shop.name}</Text>


      </View>

      {/* DETAILS CARD */}
      <View style={styles.detailsCard}>

        <Text style={styles.label}>Address</Text>
        <Text style={styles.value}>{shop.address}</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Phone</Text>
        <Text style={styles.value}>{shop.phone}</Text>

      </View>

      {/* CHAT BUTTON */}
      <TouchableOpacity
        style={styles.chatBtn}
        onPress={() =>
          router.push({
            pathname: "/ChatScreen",
            params: { shopId: shop._id, shopName: shop.shopName }
          })
        }
      >
        <Text style={styles.chatText}>Chat with Shopkeeper</Text>
      </TouchableOpacity>

    </View>
  );
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },

  header: {
    backgroundColor: "#0A62B4",
    paddingTop: 60,
    paddingBottom: 22,
    alignItems: "center",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    elevation: 6
  },

  headerTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "700"
  },

  card: {
    backgroundColor: "white",
    marginHorizontal: 18,
    marginTop: 16,
    borderRadius: 18,
    padding: 20,
    alignItems: "center",
    elevation: 5
  },

  avatar: {
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: "#0A62B4",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12
  },

  avatarText: {
    color: "white",
    fontSize: 36,
    fontWeight: "bold"
  },

  shopName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0A62B4"
  },

  owner: {
    marginTop: 5,
    color: "#666",
    fontSize: 14
  },

  detailsCard: {
    backgroundColor: "white",
    marginHorizontal: 18,
    marginTop: 18,
    borderRadius: 16,
    padding: 18,
    elevation: 4
  },

  label: {
    fontSize: 13,
    color: "#888"
  },

  value: {
    fontSize: 15,
    color: "#222",
    fontWeight: "500",
    marginTop: 4
  },

  divider: {
    height: 1,
    backgroundColor: "#EEE",
    marginVertical: 14
  },

  chatBtn: {
    backgroundColor: "#0A62B4",
    marginHorizontal: 20,
    marginTop: 30,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    elevation: 4
  },

  chatText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700"
  }
});
