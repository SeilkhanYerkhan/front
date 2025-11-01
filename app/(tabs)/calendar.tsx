import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function CalendarScreen() {
  return (
    <LinearGradient
      colors={["#A8D8FF", "#D4C3FF"]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
                      <Image source={require('../../assets/images/logo.png')} style={styles.logo} />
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

        {/* Calendar Header */}
        <View style={styles.calendarHeader}>
          <TouchableOpacity>
            <Ionicons name="chevron-back-outline" size={22} color="#fff" />
          </TouchableOpacity>

          <View>
            <Text style={styles.monthText}>Октябрь</Text>
            <Text style={styles.yearText}>2025</Text>
          </View>

          <TouchableOpacity>
            <Ionicons name="chevron-forward-outline" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Calendar Grid */}
        <View style={styles.weekRow}>
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => (
            <Text key={i} style={styles.weekday}>
              {d}
            </Text>
          ))}
        </View>

        {/* Days */}
        <View style={styles.daysGrid}>
          {Array.from({ length: 31 }).map((_, i) => (
            <TouchableOpacity
              key={i}
              style={[
                styles.day,
                i + 1 === 2 && styles.activeDay,
              ]}
            >
              <Text
                style={[
                  styles.dayText,
                  i + 1 === 2 && styles.activeDayText,
                ]}
              >
                {i + 1}
              </Text>
              {i + 1 === 2 && <View style={styles.dot} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Event Cards */}
        <View style={styles.eventsContainer}>
          <View style={styles.eventCard}>
            <View style={styles.eventHeader}>
              <View style={styles.dotGreen} />
              <Text style={styles.eventDate}>3.08.2025</Text>
            </View>
            <Text style={styles.eventTitle}>Химчистка</Text>
            <Text style={styles.eventSubtitle}>Анна Филер</Text>
            <Ionicons name="ellipsis-horizontal" size={20} color="#ccc" style={styles.eventMenu} />
          </View>

          <View style={[styles.eventCard, styles.eventCardBlur]}>
            <View style={styles.eventHeader}>
              <View style={styles.dotGreen} />
              <Text style={styles.eventDate}>3.08.2025</Text>
            </View>
            <Text style={styles.eventTitle}>Химчистка</Text>
            <Text style={styles.eventSubtitle}>Анна Филер</Text>
          </View>
        </View>

        {/* Floating button */}
        <TouchableOpacity style={styles.fab}>
          <LinearGradient
            colors={["#A28BFF", "#6C63FF"]}
            style={styles.fabGradient}
          >
            <Ionicons name="add" size={28} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 120 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 40,
  },
  logoContainer: { flexDirection: 'row', alignItems: 'center' },
  logo: { width: 100, height: 50, marginRight: 6 },
  rightHeader: { flexDirection: "row", alignItems: "center", gap: 10 },
  langButton: {
    backgroundColor: "#EDEAFF",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  langText: { color: "#4E4B66", fontWeight: "600" },
  avatar: { width: 38, height: 38, borderRadius: 19 },
  calendarHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 35,
    marginBottom: 15,
  },
  monthText: { fontSize: 22, fontWeight: "600", color: "#fff", textAlign: "center" },
  yearText: { fontSize: 14, color: "#dbe8ff", textAlign: "center" },
  weekRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  weekday: { color: "#fff", fontSize: 13, opacity: 0.8, textAlign: "center", width: 40 },
  daysGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  day: {
    width: "13%",
    alignItems: "center",
    paddingVertical: 8,
    marginVertical: 2,
  },
  dayText: { color: "#fff", fontSize: 15 },
  activeDay: {
    backgroundColor: "#A28BFF",
    borderRadius: 12,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  activeDayText: { color: "#fff", fontWeight: "bold" },
  dot: {
    width: 5,
    height: 5,
    backgroundColor: "#42E8C4",
    borderRadius: 3,
    position: "absolute",
    bottom: 4,
  },
  eventsContainer: { marginTop: 20 },
  eventCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    position: "relative",
  },
  eventHeader: { flexDirection: "row", alignItems: "center", gap: 6 },
  dotGreen: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#42E8C4" },
  eventDate: { fontSize: 13, color: "#666" },
  eventTitle: { fontSize: 16, fontWeight: "600", color: "#333", marginTop: 6 },
  eventSubtitle: { fontSize: 14, color: "#999", marginTop: 3 },
  eventMenu: { position: "absolute", right: 15, top: 18 },
  eventCardBlur: { opacity: 0.4 },
  fab: { position: "absolute", bottom: 30, alignSelf: "center" },
  fabGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 6,
  },
  
});
