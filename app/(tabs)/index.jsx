import icedCoffeeImg from "@/assets/images/iced-coffee.png";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Animated,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View
} from "react-native";

export default function App() {
  const router = useRouter();
  const [serverMsg, setServerMsg] = useState("");
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    // ☕ Fade-in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start();

    // ✅ Backend test API
    axios
      .get("http://192.168.0.113:3000/")
      .then((res) => {
        console.log("✅ Backend response:", res.data);
        setServerMsg(res.data);
      })
      .catch((err) => {
        console.log("❌ Backend error:", err.message);
        setServerMsg("Backend not reachable");
      });
  }, []);

  const handleLogin = async () => {
    const loggedIn = await AsyncStorage.getItem("loggedIn");
    if (loggedIn === "true") {
      router.push("/coffee-brands");
    } else {
      router.push("/login");
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground source={icedCoffeeImg} resizeMode="cover" style={styles.image}>
        <View style={styles.overlay}>
          <Animated.Text style={[styles.text, { opacity: fadeAnim }]}>Coffee Shop</Animated.Text>

          {/* ☕ Cup-style login button */}
          <Pressable style={styles.cupButton} onPress={handleLogin}>
            <View style={styles.cupTop}>
              <View style={styles.cupLiquid} />
            </View>
            <View style={styles.cupBody}>
              <Text style={styles.buttonText}>LOGIN</Text>
            </View>
            <View style={styles.cupHandle} />
          </Pressable>

          {/* ✅ Backend status */}
          <Text style={styles.backendText}>{serverMsg}</Text>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  image: { flex: 1, justifyContent: "center" },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  text: {
    color: "white",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 50,
  },
  // ☕ Coffee cup design
  cupButton: {
    alignItems: "center",
    justifyContent: "flex-end",
    width: 120,
    height: 140,
    marginTop: 10,
    position: "relative",
  },
  cupTop: {
    width: 100,
    height: 25,
    backgroundColor: "#D7CCC8",
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    overflow: "hidden",
    position: "absolute",
    top: 0,
  },
  cupLiquid: {
    backgroundColor: "#6f4e37",
    width: "100%",
    height: "80%",
    marginTop: "auto",
  },
  cupBody: {
    backgroundColor: "#A1887F",
    width: 100,
    height: 90,
    borderBottomLeftRadius: 45,
    borderBottomRightRadius: 45,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 25,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 5,
  },
  cupHandle: {
    position: "absolute",
    right: -20,
    top: 40,
    width: 35,
    height: 55,
    borderWidth: 6,
    borderColor: "#A1887F",
    borderRadius: 30,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  backendText: {
    color: "white",
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
  },
});
