import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Profile() {
  const router = useRouter();
  const [mobile, setMobile] = useState("9876543210");
  const [password, setPassword] = useState("********");

  const handleChangeMobile = () => {
    Alert.alert("Mobile Updated", `Your new number is ${mobile}`);
  };

  const handleChangePassword = () => {
    Alert.alert("Password Updated", "Your password has been changed successfully");
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("isLoggedIn");
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.value}>Venkatesh</Text>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Mobile Number:</Text>
        <TextInput
          style={styles.input}
          value={mobile}
          onChangeText={setMobile}
          keyboardType="phone-pad"
        />
        <Pressable style={styles.button} onPress={handleChangeMobile}>
          <Text style={styles.buttonText}>Change Mobile</Text>
        </Pressable>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Password:</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <Pressable style={styles.button} onPress={handleChangePassword}>
          <Text style={styles.buttonText}>Change Password</Text>
        </Pressable>
      </View>

      <Pressable style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 26, fontWeight: "bold", textAlign: "center", marginBottom: 30 },
  field: { marginBottom: 25 },
  label: { fontSize: 16, color: "#666", marginBottom: 5 },
  value: { fontSize: 18, fontWeight: "600", color: "#333", marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    fontSize: 16,
    color: "#333",
  },
  button: {
    backgroundColor: "#444",
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 8,
  },
  buttonText: { color: "#fff", fontSize: 16, textAlign: "center" },
  logoutBtn: {
    backgroundColor: "#b33a3a",
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 40,
  },
  logoutText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});
