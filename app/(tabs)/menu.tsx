import React from "react";
import { View, Text, StyleSheet, TextInput, Image, ScrollView, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function MenuScreen() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={["#A8D8FF", "#D4C3FF"]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Image source={require("../../assets/images/logo.png")} style={styles.logo} />
          </View>
          <View style={styles.rightHeader}>
            <TouchableOpacity style={styles.langButton}>
              <Text style={styles.langText}>KZ ▾</Text>
            </TouchableOpacity>
            <Image
              source={{ uri: "https://randomuser.me/api/portraits/men/41.jpg" }}
              style={styles.avatar}
            />
          </View>
        </View>

        {/* Search bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Что почистить?"
            placeholderTextColor="#999"
          />
        </View>

        {/* Cards */}
        <View style={styles.cardsContainer}>
          {Array.from({ length: 8 }).map((_, index) => (
            <TouchableOpacity
              key={index}
              style={styles.card}
              onPress={() => router.push("/order")}
            >
              <Ionicons name="shirt-outline" size={36} color="#A28BFF" />
              <Text style={styles.cardTitle}>Химчистка одежды</Text>
              <Text style={styles.cardPrice}>от 2000₸</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 120 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 40 },
  logoContainer: { flexDirection: "row", alignItems: "center" },
  logo: { width: 100, height: 50 },
  rightHeader: { flexDirection: "row", alignItems: "center", gap: 10 },
  langButton: {
    backgroundColor: "#EDEAFF",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  langText: { color: "#4E4B66", fontWeight: "600" },
  avatar: { width: 38, height: 38, borderRadius: 19 },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 20,
    elevation: 2,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 16, color: "#333" },
  cardsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 25,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    width: "48%",
    paddingVertical: 25,
    alignItems: "center",
    marginBottom: 18,
    elevation: 3,
  },
  cardTitle: { fontSize: 15, fontWeight: "600", color: "#333", marginTop: 8 },
  cardPrice: { fontSize: 14, fontWeight: "bold", color: "#7B61FF", marginTop: 4 },
});
