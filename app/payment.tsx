import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function PaymentScreen() {
  const router = useRouter();

  return (
    <LinearGradient colors={["#A8D8FF", "#D4C3FF"]} style={styles.container}>
      <Text style={styles.title}>Метод оплаты</Text>

      <View style={styles.card}>
        <Ionicons name="card-outline" size={24} color="#7B61FF" />
        <Text style={styles.cardText}>Кредитная карта 3564 **** 9055</Text>
      </View>

      <View style={styles.card}>
        <Ionicons name="card-outline" size={24} color="#7B61FF" />
        <Text style={styles.cardText}>Кредитная карта 3520 **** 9184</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/success")}>
        <LinearGradient colors={["#7B61FF", "#A28BFF"]} style={styles.gradientButton}>
          <Text style={styles.buttonText}>Подтвердить</Text>
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: "700", color: "#333", marginBottom: 20 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
  },
  cardText: { marginLeft: 10, fontSize: 16, color: "#333" },
  button: { borderRadius: 15, overflow: "hidden", marginTop: 30 },
  gradientButton: { paddingVertical: 15, alignItems: "center", borderRadius: 15 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
