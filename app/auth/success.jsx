import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Success() {
  const router = useRouter();
  return (
    <LinearGradient colors={['#7DB6FF', '#B36CFF']} style={styles.container}>
      <Ionicons name="checkmark-circle" size={100} color="white" />

      <Text style={styles.title}>Готово</Text>
      <Text style={styles.subtitle}>Добро пожаловать, Имя!</Text>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/(tabs)')}>
        <View style={styles.buttonInner}>
          <Text style={styles.buttonText}>Перейти на главную</Text>
        </View>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: 'white',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 18,
    color: 'white',
    marginTop: 8,
    marginBottom: 40,
    textAlign: 'center',
  },
  button: {
    width: '80%',
  },
  buttonInner: {
    backgroundColor: 'white',
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  buttonText: {
    color: '#B36CFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
