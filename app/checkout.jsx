import axios from "axios";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Checkout() {
  const { qty, total, item } = useLocalSearchParams();
  const router = useRouter();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");
  const [loading, setLoading] = useState(false);

  // ✅ Function to place order and send to backend
  const placeOrder = async () => {
    if (!name || !mobile || !address) {
      Alert.alert("⚠️ Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post("http://192.168.0.113:3000/orders", {
        name,
        mobile,
        address,
        item,
        qty,
        total,
        payment,
      });

      if (response.status === 200) {
        Alert.alert(
          "✅ Order Placed!",
          `Thank you, ${name}!\n\nItem: ${item}\nQty: ${qty}\nTotal: ₹${total}\nPayment: ${payment}`
        );
        router.back();
      }
    } catch (error) {
      console.error("❌ Error placing order:", error);
      Alert.alert("❌ Failed to place order", "Please try again later!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Checkout</Text>

      <Text style={styles.itemInfo}>{item} × {qty}</Text>
      <Text style={styles.total}>Total: ₹{total}</Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Mobile Number"
        keyboardType="phone-pad"
        value={mobile}
        onChangeText={setMobile}
      />
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Delivery Address"
        value={address}
        onChangeText={setAddress}
        multiline
      />

      <Text style={styles.paymentLabel}>Payment Method:</Text>
      <Pressable
        style={[
          styles.paymentButton,
          payment === "Cash on Delivery" && styles.selectedPayment,
        ]}
        onPress={() => setPayment("Cash on Delivery")}
      >
        <Text>💵 Cash on Delivery</Text>
      </Pressable>
      <Pressable
        style={[
          styles.paymentButton,
          payment === "UPI / Card" && styles.selectedPayment,
        ]}
        onPress={() => setPayment("UPI / Card")}
      >
        <Text>💳 UPI / Card</Text>
      </Pressable>

      <Pressable
        style={[styles.placeButton, loading && { opacity: 0.6 }]}
        onPress={placeOrder}
        disabled={loading}
      >
        <Text style={styles.placeText}>
          {loading ? "Placing Order..." : "Place Order"}
        </Text>
      </Pressable>

      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>← Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#3e2723",
  },
  itemInfo: { fontSize: 18, textAlign: "center", marginBottom: 5 },
  total: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#4e342e",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginVertical: 8,
    fontSize: 16,
  },
  multiline: { height: 80, textAlignVertical: "top" },
  paymentLabel: { fontSize: 18, fontWeight: "600", marginTop: 15 },
  paymentButton: {
    borderWidth: 1,
    borderColor: "#aaa",
    padding: 12,
    borderRadius: 10,
    marginVertical: 5,
  },
  selectedPayment: { backgroundColor: "#ffecb3", borderColor: "#fbc02d" },
  placeButton: {
    backgroundColor: "#6d4c41",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },
  placeText: { color: "white", fontSize: 18, fontWeight: "bold" },
  backButton: { marginTop: 20, alignItems: "center" },
  backText: { color: "#6d4c41", fontSize: 16 },
});
