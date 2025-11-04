import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Login screen (no navigation bar) */}
      <Stack.Screen name="index" options={{ headerShown: false }} />

      {/* Tabs group (Home / Explore / Profile) */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
