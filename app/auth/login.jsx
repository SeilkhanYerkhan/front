import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function Login() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const router = useRouter();

  return (
    <LinearGradient colors={['#E2D4FF', '#FFFFFF']} style={styles.container}>
      <Text style={styles.title}>Добро пожаловать в Domok</Text>

      <TextInput
        style={styles.input}
        placeholder="Имя"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Номер телефона"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/auth/verify')}
      >
        <LinearGradient colors={['#7DB6FF', '#B36CFF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.buttonInner}>
          <Text style={styles.buttonText}>Получить код</Text>
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30 },
  title: { fontSize: 22, fontWeight: '600', color: '#4B3B75', marginBottom: 40, textAlign: 'center' },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginVertical: 10,
    fontSize: 16,
    elevation: 2,
  },
  button: { width: '100%', marginTop: 30 },
  buttonInner: { paddingVertical: 15, borderRadius: 30, alignItems: 'center' },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});
