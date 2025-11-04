import BaristaImg from "@/assets/images/barista-coffee.jpg";
import { useRouter } from "expo-router";
import { ImageBackground, Pressable, StyleSheet, Text, View } from "react-native";

export default function Barista() {
  const router = useRouter();

  return (
    <ImageBackground source={BaristaImg} style={styles.bg} blurRadius={3}>
      <View style={styles.overlay}>
        <Text style={styles.title}>☕ Barista Varieties</Text>

        <View style={styles.listContainer}>
          <Pressable style={styles.itemBox}>
            <Text style={styles.item}>Barista Espresso</Text>
          </Pressable>

          <Pressable style={styles.itemBox}>
            <Text style={styles.item}>Barista Americano</Text>
          </Pressable>

          <Pressable style={styles.itemBox}>
            <Text style={styles.item}>Barista Mocha</Text>
          </Pressable>

          <Pressable style={styles.itemBox}>
            <Text style={styles.item}>Barista Latte</Text>
          </Pressable>

          <Pressable style={styles.itemBox}>
            <Text style={styles.item}>Barista Cappuccino</Text>
          </Pressable>

          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backText}>← Back</Text>
          </Pressable>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    resizeMode: "cover",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)", // transparent dark overlay
    alignItems: "center",
    paddingTop: 80,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginBottom: 25,
  },
  listContainer: {
    width: "90%",
    alignItems: "center",
  },
  itemBox: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
    marginVertical: 8,
  },
  item: {
    color: "white",
    fontSize: 20,
    fontWeight: "600",
  },
  backButton: {
    marginTop: 25,
  },
  backText: {
    color: "white",
    fontSize: 16,
  },
});
