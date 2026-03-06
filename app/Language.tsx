import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Image,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export const options = {
  headerShown: false,
};

export default function Language() {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <ScrollView style={styles.scrollView}>
        {/* Floating Back Button */}
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Image
            source={{
              uri: "https://img.icons8.com/ios-filled/50/004AAD/left.png",
            }}
            resizeMode="contain"
            style={styles.backArrow}
          />
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.headerWrapper}>
          <View style={styles.header}>
            {/* Centered Bismillah */}
            <View style={styles.headerCenter}>
              <Text style={styles.headerText}>
                {"بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ"}
              </Text>
            </View>
          </View>
        </View>

        {/* Title */}
        <View style={styles.view2}>
          <View style={styles.view3}>
            <Text style={styles.text2}>Select Your Language</Text>
          </View>
        </View>

        {/* Language Options */}
        <View style={styles.column}>
          {/* English Option */}
          <TouchableOpacity
            style={[
              styles.row2,
              selectedLanguage === "English" && styles.selectedOption,
            ]}
            onPress={() => setSelectedLanguage("English")}
          >
            <Text
              style={[
                styles.text3,
                selectedLanguage === "English" && styles.selectedText,
              ]}
            >
              English
            </Text>
            <View style={styles.outerCircle}>
              {selectedLanguage === "English" && (
                <View style={styles.innerCircle} />
              )}
            </View>
          </TouchableOpacity>

          {/* Urdu Option */}
          <TouchableOpacity
            style={[
              styles.row2,
              selectedLanguage === "Urdu" && styles.selectedOption,
            ]}
            onPress={() => setSelectedLanguage("Urdu")}
          >
            <Text
              style={[
                styles.text3,
                selectedLanguage === "Urdu" && styles.selectedText,
              ]}
            >
              اردو
            </Text>
            <View style={styles.outerCircle}>
              {selectedLanguage === "Urdu" && (
                <View style={styles.innerCircle} />
              )}
            </View>
          </TouchableOpacity>

          {/* Save Button */}
          <TouchableOpacity
            style={[styles.button, !selectedLanguage && { opacity: 0.5 }]}
            disabled={!selectedLanguage}
            onPress={() => {
              if (selectedLanguage) {
                router.push("/StartingPage");
              }
            }}
          >
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  scrollView: { flex: 1, backgroundColor: "#004AAD" },

  // ✅ Floating Back Button (Your Requested Design)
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
  backArrow: {
    width: 28,
    height: 28,
    tintColor: "#004AAD",
  },

  headerWrapper: {
    paddingTop: 40,
    backgroundColor: "#FFFFFF",
    borderBottomRightRadius: 32,
    borderBottomLeftRadius: 32,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  header: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
  },
  headerCenter: { alignItems: "center" },
  headerText: {
    color: "#004AAD",
    fontSize: 20,
    fontWeight: "bold",
  },

  view2: { alignItems: "flex-end", marginBottom: 20 },
  view3: { paddingRight: 80 },
  text2: { color: "#FFFFFF", fontSize: 20, fontWeight: "bold" },

  column: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: 22,
    paddingVertical: 30,
  },
  row2: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: "#F7F7F7",
    borderRadius: 10,
    marginBottom: 14,
  },
  selectedOption: {
    borderColor: "#004AAD",
    backgroundColor: "#F0F6FF",
  },
  text3: {
    color: "#262626",
    fontSize: 16,
    fontWeight: "bold",
  },
  selectedText: {
    color: "#004AAD",
  },

  outerCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#004AAD",
    alignItems: "center",
    justifyContent: "center",
  },
  innerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#004AAD",
  },

  button: {
    alignItems: "center",
    backgroundColor: "#004AAD",
    borderRadius: 8,
    paddingVertical: 12,
    marginTop: 30,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});
