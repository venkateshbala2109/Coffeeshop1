    import latteImg from "@/assets/images/CaffeLatte.jpg";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

    export default function Latte() {
    const [qty, setQty] = useState(1);
    const pricePerCup = 160; // 👈 Latte price
    const router = useRouter();

    const increaseQty = () => setQty(qty + 1);
    const decreaseQty = () => {
        if (qty > 1) setQty(qty - 1);
    };

    // navigate to checkout page with data
    const goToCheckout = () => {
        router.push({
        pathname: "/checkout",
        params: { qty, total: qty * pricePerCup, item: "Latte" },
        });
    };

    return (
        <View style={styles.container}>
        <Image source={latteImg} style={styles.image} />
        <Text style={styles.title}>Latte</Text>
        <Text style={styles.price}>₹{pricePerCup} per cup</Text>

        {/* Quantity control */}
        <View style={styles.qtyContainer}>
            <Pressable style={styles.qtyButton} onPress={decreaseQty}>
            <Text style={styles.qtyText}>-</Text>
            </Pressable>
            <Text style={styles.qtyValue}>{qty}</Text>
            <Pressable style={styles.qtyButton} onPress={increaseQty}>
            <Text style={styles.qtyText}>+</Text>
            </Pressable>
        </View>

        <Text style={styles.total}>Total: ₹{qty * pricePerCup}</Text>

        {/* Go to checkout page */}
        <Pressable style={styles.cartButton} onPress={goToCheckout}>
            <Text style={styles.cartText}>Proceed to Checkout</Text>
        </Pressable>

        <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backText}>← Back</Text>
        </Pressable>
        </View>
    );
    }

    const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
    image: { width: 200, height: 200, borderRadius: 15, marginBottom: 20 },
    title: { fontSize: 28, fontWeight: "bold", color: "#3e2723" },
    price: { fontSize: 20, color: "#6d4c41", marginVertical: 10 },
    qtyContainer: { flexDirection: "row", alignItems: "center", marginVertical: 15 },
    qtyButton: { backgroundColor: "#d7ccc8", paddingHorizontal: 15, paddingVertical: 8, borderRadius: 10 },
    qtyText: { fontSize: 20, color: "#3e2723" },
    qtyValue: { fontSize: 22, fontWeight: "bold", marginHorizontal: 20 },
    total: { fontSize: 22, fontWeight: "bold", color: "#4e342e", marginVertical: 10 },
    cartButton: { backgroundColor: "#6d4c41", paddingHorizontal: 30, paddingVertical: 12, borderRadius: 15, marginTop: 5 },
    cartText: { color: "white", fontSize: 18, fontWeight: "bold" },
    backButton: { marginTop: 20 },
    backText: { color: "#6d4c41", fontSize: 16 },
    });
