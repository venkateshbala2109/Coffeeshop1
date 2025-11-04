import bluetokaiImg from "@/assets/images/blue-tokai1.png";
import { useRouter } from "expo-router";
import { ImageBackground, Pressable, StyleSheet, Text, View } from "react-native";

export default function BlueTokai() {
  const router = useRouter();

  return (
    <ImageBackground source={bluetokaiImg} style={styles.bg} blurRadius={3}>
      <View style={styles.overlay}>
        <Text style={styles.title}>☕ Blue Tokai Varieties</Text>

        <View style={styles.listContainer}>
          <Pressable style={styles.itemBox}>
            <Text style={styles.item}>Blue Tokai Attikan Estate</Text>
          </Pressable>

          <Pressable style={styles.itemBox}>
            <Text style={styles.item}>Blue Tokai Silver Oak</Text>
          </Pressable>

          <Pressable style={styles.itemBox}>
            <Text style={styles.item}>Blue Tokai Vienna Roast</Text>
          </Pressable>

          <Pressable style={styles.itemBox}>
            <Text style={styles.item}>Blue Tokai Thogarihunkal Estate</Text>
          </Pressable>

          <Pressable style={styles.itemBox}>
            <Text style={styles.item}>Blue Tokai Cold Brew</Text>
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
