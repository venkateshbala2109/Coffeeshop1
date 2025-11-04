import BruImg from "@/assets/images/bru-coffee.jpg";
import { useRouter } from "expo-router";
import { ImageBackground, Pressable, StyleSheet, Text, View } from "react-native";

export default function Bru() {
  const router = useRouter();

  return (
    <ImageBackground source={BruImg} style={styles.bg} blurRadius={3}>
      <View style={styles.overlay}>
        <Text style={styles.title}>☕ Bru Varieties</Text>

        <View style={styles.listContainer}>
          <View style={styles.itemBox}>
            <Text style={styles.item}>Bru Instant Coffee</Text>
          </View>

          <View style={styles.itemBox}>
            <Text style={styles.item}>Bru Filter Coffee</Text>
          </View>

          <View style={styles.itemBox}>
            <Text style={styles.item}>Bru Gold</Text>
          </View>

          <View style={styles.itemBox}>
            <Text style={styles.item}>Bru Green Label</Text>
          </View>

          <View style={styles.itemBox}>
            <Text style={styles.item}>Bru Original</Text>
          </View>

          {/* 🔙 Back Button (Same style as Starbucks) */}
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
    backgroundColor: "rgba(0,0,0,0.3)", // transparent overlay like Starbucks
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
