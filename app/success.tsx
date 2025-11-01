import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export default function SuccessScreen() {
  const router = useRouter();

  return (
    <LinearGradient colors={["#A8D8FF", "#D4C3FF"]} style={styles.container}>
      <View style={styles.card}>
        <Ionicons name="checkmark-circle" size={60} color="#7B61FF" />
        <Text style={styles.title}>Успешно!</Text>
        <Text style={styles.text}>
          Ваш платёж прошёл успешно. Квитанция об этой покупке отправлена на вашу почту.
        </Text>

        <TouchableOpacity onPress={() => router.push("/(tabs)/menu")} style={styles.button}>
          <LinearGradient colors={["#7B61FF", "#A28BFF"]} style={styles.gradientButton}>
            <Text style={styles.buttonText}>Вернуться</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    width: "85%",
  },
  title: { fontSize: 22, fontWeight: "700", color: "#333", marginTop: 15 },
  text: { textAlign: "center", color: "#666", marginTop: 10, lineHeight: 20 },
  button: { borderRadius: 15, overflow: "hidden", marginTop: 25, width: "100%" },
  gradientButton: { paddingVertical: 12, alignItems: "center", borderRadius: 15 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
