import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!name || !mobile || !password) {
      Alert.alert("Error", "All fields are required");
      return;
    }

    try {
      // ✅ Your system IP (same WiFi)
      const response = await fetch("http://192.168.0.113:3000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, mobile, password }),
      });

      // ✅ Convert backend response to JSON
      const data = await response.json();
      console.log("✅ Backend response:", data);

      // ✅ Success or Error
      if (response.ok) {
        Alert.alert("✅ Success", data.message);
        router.push("/login"); // navigate to login page
      } else {
        Alert.alert("❌ Error", data.message || "Registration failed");
      }
    } catch (error) {
      console.error("🚨 Network error:", error);
      Alert.alert("Error", "Cannot connect to backend. Check your IP or WiFi.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>

      <TextInput
        placeholder="Name"
        style={styles.input}
        onChangeText={setName}
        value={name}
      />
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

      <Pressable style={styles.btn} onPress={handleRegister}>
        <Text style={styles.btnText}>Register</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
  btn: {
    backgroundColor: "#6f4e37",
    padding: 15,
    borderRadius: 8,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
