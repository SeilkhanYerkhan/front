import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function Verify() {
  const [code, setCode] = useState('');
  const router = useRouter();

  return (
    <LinearGradient colors={['#E2D4FF', '#FFFFFF']} style={styles.container}>
      <Text style={styles.title}>Введите код</Text>
      <Text style={styles.subtitle}>Код отправлен на +7 747 123-45-67</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        maxLength={4}
        value={code}
        onChangeText={setCode}
      />

      <TouchableOpacity style={styles.button} onPress={() => router.push('/auth/success')}>
        <LinearGradient colors={['#7DB6FF', '#B36CFF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.buttonInner}>
          <Text style={styles.buttonText}>Отправить</Text>
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30 },
  title: { fontSize: 22, fontWeight: '600', color: '#4B3B75', marginBottom: 10 },
  subtitle: { fontSize: 15, color: '#777', marginBottom: 30 },
  input: {
    width: '60%',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    fontSize: 24,
    textAlign: 'center',
    letterSpacing: 10,
    elevation: 2,
  },
  button: { width: '100%', marginTop: 30 },
  buttonInner: { paddingVertical: 15, borderRadius: 30, alignItems: 'center' },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});
