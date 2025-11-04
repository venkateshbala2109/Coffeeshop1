import starbucksImg from "@/assets/images/starbucks-coffee2.jpg";
import { useRouter } from "expo-router";
import { ImageBackground, Pressable, StyleSheet, Text, View } from "react-native";

export default function Starbucks() {
  const router = useRouter();
  return (
    <ImageBackground source={starbucksImg} style={styles.bg} blurRadius={3}>
      <View style={styles.overlay}>
        <Text style={styles.title}>☕ Starbucks Varieties</Text>

        <View style={styles.listContainer}>
          <Pressable
            onPress={() => router.push("/cappuccino")}
            style={styles.itemBox}
          >
            <Text style={styles.item}>Cappuccino</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push("/latte")}
            style={styles.itemBox}
          >
            <Text style={styles.item}>Latte</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push("/mocha")}
            style={styles.itemBox}
          >
            <Text style={styles.item}>Mocha</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push("/expresso")}
            style={styles.itemBox}
          >
            <Text style={styles.item}>Expresso</Text>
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
    backgroundColor: "rgba(0,0,0,0.3)", // transparent black overlay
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
    backgroundColor: "rgba(255,255,255,0.15)", // transparent box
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
