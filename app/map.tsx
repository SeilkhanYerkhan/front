import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { WebView } from "react-native-webview";

export default function MapScreen() {
  const router = useRouter();

  // HTML-код с Яндекс.Картой (встроенный через iframe)
  const mapHTML = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>html, body, #map {height: 100%; margin: 0; padding: 0;}</style>
      </head>
      <body>
        <iframe 
          src="https://yandex.ru/map-widget/v1/?um=constructor%3A2b6a963b7270933d90d29b79b6f4e3e6fa84ecfa993228d9c3b8c40b5f6a6405&amp;source=constructor" 
          width="100%" 
          height="100%" 
          frameborder="0">
        </iframe>
      </body>
    </html>
  `;

  return (
    <LinearGradient colors={["#A8D8FF", "#D4C3FF"]} style={styles.container}>
      <View style={styles.mapContainer}>
        <WebView
          source={{ html: mapHTML }}
          style={styles.map}
          javaScriptEnabled
          domStorageEnabled
        />
      </View>

      <View style={styles.addressBox}>
        <Text style={styles.address}>Алматы, Университет Нархоз</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/payment")}>
        <LinearGradient colors={["#7B61FF", "#A28BFF"]} style={styles.gradientButton}>
          <Text style={styles.buttonText}>Подтвердить</Text>
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "flex-end", alignItems: "center" },
  mapContainer: {
    position: "absolute",
    top: 0,
    width: "100%",
    height: "100%",
  },
  map: { flex: 1 },
  addressBox: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    width: "90%",
    alignItems: "center",
  },
  address: { fontSize: 16, fontWeight: "600", color: "#333" },
  button: { width: "90%", marginBottom: 40, borderRadius: 15, overflow: "hidden" },
  gradientButton: { paddingVertical: 15, alignItems: "center", borderRadius: 15 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
