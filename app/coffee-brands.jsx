import baristaImg from "@/assets/images/barista.png";
import bluetokaiImg from "@/assets/images/blue tokai.jpg";
import bruImg from "@/assets/images/bru.jpg";
import coffeeBg from "@/assets/images/coffee-brand.png";
import nescafeImg from "@/assets/images/nescafe.jpg";
import starbucksImg from "@/assets/images/starbucks.jpg";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function CoffeeBrands() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("loggedIn");
      await AsyncStorage.removeItem("user");
      router.replace("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <ImageBackground source={coffeeBg} style={styles.bg} blurRadius={3}>
      <ScrollView contentContainerStyle={styles.overlay}>
        {/* 🔹 Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Coffee Brands</Text>

          <Pressable style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </Pressable>
        </View>

        {/* 🔹 Grid Style List */}
        <View style={styles.grid}>
          <Pressable
            style={styles.card}
            onPress={() => router.push("/starbucks")}
          >
            <Image source={starbucksImg} style={styles.cardImage} />
            <Text style={styles.cardText}>STARBUCKS</Text>
          </Pressable>

          <Pressable style={styles.card} onPress={() => router.push("/bru")}>
            <Image source={bruImg} style={styles.cardImage} />
            <Text style={styles.cardText}>BRU</Text>
          </Pressable>

          <Pressable style={styles.card} onPress={() => router.push("/nescafe")}>
            <Image source={nescafeImg} style={styles.cardImage} />
            <Text style={styles.cardText}>NESCAFÉ</Text>
          </Pressable>

          <Pressable style={styles.card} onPress={() => router.push("/barista")}>
            <Image source={baristaImg} style={styles.cardImage} />
            <Text style={styles.cardText}>BARISTA</Text>
          </Pressable>

          <Pressable
            style={styles.card}
            onPress={() => router.push("/bluetokai")}
          >
            <Image source={bluetokaiImg} style={styles.cardImage} />
            <Text style={styles.cardText}>BLUE TOKAI</Text>
          </Pressable>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    resizeMode: "cover",
  },
  overlay: {
    flexGrow: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    paddingTop: 50,
    paddingHorizontal: 15,
    paddingBottom: 60,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "white",
  },
  logoutBtn: {
    backgroundColor: "#E53935",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  logoutText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.9)",
    width: "47%",
    borderRadius: 15,
    paddingVertical: 20,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  cardImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginBottom: 10,
  },
  cardText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#3e2723",
  },
});
