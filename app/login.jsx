import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Login() {
  const router = useRouter();
  const [mobile, setMobile] = useState("");111
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!mobile || !password) {
      Alert.alert("Error", "Please enter both mobile and password");
      return;
    }

    try {
      // ✅ Connect to your backend
      const response = await fetch("http://192.168.0.113:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ mobile, password }),
      });

      const data = await response.json();
      console.log("✅ Backend response:", data);

      if (response.ok) {
        // ✅ Save login info locally
        await AsyncStorage.setItem("loggedIn", "true"); // ✅ store login status
        Alert.alert("Success", "Login successful!");
        router.replace("/coffee-brands");
      } else {
        Alert.alert("Error", data.message || "Invalid credentials");
      }
    } catch (error) {
      console.error("🚨 Network error:", error);
      Alert.alert("Error", "Cannot connect to backend. Check your IP or WiFi.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Mobile"
        style={styles.input}
        keyboardType="number-pad"
        onChangeText={setMobile}
        value={mobile}
      />
      <TextInput
        placeholder="Password"
        style={styles.input}
        secureTextEntry
        onChangeText={setPassword}
        value={password}
      />

      <Pressable style={styles.btn} onPress={handleLogin}>
        <Text style={styles.btnText}>Login</Text>
      </Pressable>

      <Pressable onPress={() => router.push("/register")}>
        <Text style={styles.link}>Don’t have an account? Register</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 10, borderRadius: 8 },
  btn: { backgroundColor: "#6f4e37", padding: 15, borderRadius: 8 },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  link: { textAlign: "center", marginTop: 10, color: "#6f4e37" },
});
