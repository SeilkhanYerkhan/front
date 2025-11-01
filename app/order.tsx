import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export default function OrderScreen() {
  const router = useRouter();
  const [count, setCount] = useState(3);

  return (
    <LinearGradient colors={["#A8D8FF", "#D4C3FF"]} style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Ваши заказы</Text>

        <View style={styles.card}>
          <Ionicons name="shirt-outline" size={28} color="#A28BFF" />
          <View style={styles.cardInfo}>
            <Text style={styles.name}>Платье</Text>
            <Text style={styles.price}>5000 ₸ / изделие</Text>
          </View>
          <View style={styles.counterContainer}>
            <TouchableOpacity onPress={() => setCount(Math.max(1, count - 1))}>
              <Ionicons name="remove-circle-outline" size={24} color="#A28BFF" />
            </TouchableOpacity>
            <Text style={styles.counter}>{count}</Text>
            <TouchableOpacity onPress={() => setCount(count + 1)}>
              <Ionicons name="add-circle-outline" size={24} color="#A28BFF" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.totalContainer}>
          <Text style={styles.totalText}>Итого</Text>
          <Text style={styles.totalPrice}>{count * 5000} ₸</Text>
        </View>

        <TouchableOpacity onPress={() => router.push("/calendar")} style={styles.button}>
          <LinearGradient colors={["#7B61FF", "#A28BFF"]} style={styles.gradientButton}>
            <Text style={styles.buttonText}>Подтвердить</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20 },
  title: { fontSize: 20, fontWeight: "700", color: "#333", marginBottom: 20 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
  },
  cardInfo: { flex: 1, marginLeft: 10 },
  name: { fontSize: 16, fontWeight: "600", color: "#333" },
  price: { fontSize: 14, color: "#666", marginTop: 3 },
  counterContainer: { flexDirection: "row", alignItems: "center", gap: 6 },
  counter: { fontSize: 18, fontWeight: "700", color: "#7B61FF" },
  totalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 40,
  },
  totalText: { fontSize: 18, color: "#333" },
  totalPrice: { fontSize: 18, fontWeight: "700", color: "#7B61FF" },
  button: { borderRadius: 15, overflow: "hidden" },
  gradientButton: { paddingVertical: 15, alignItems: "center", borderRadius: 15 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
