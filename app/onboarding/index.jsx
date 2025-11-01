import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function Onboarding1() {
  const router = useRouter();

  return (
    <LinearGradient colors={['#E2D4FF', '#FFFFFF']} style={styles.container}>
      <View style={styles.content}>
        <Image
          source={require('../../assets/clean.png')}
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={styles.title}>
          Заберем вещи, очистим{'\n'}и вернем вам
        </Text>
        <Text style={styles.subtitle}>Эко-средства, аккуратная упаковка</Text>
      </View>
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/onboarding/step2')}
      >
        <LinearGradient
          colors={['#7DB6FF', '#B36CFF']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.buttonInner}
        >
          <Text style={styles.buttonText}>Далее</Text>
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between', alignItems: 'center' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 60 },
  image: { width: 220, height: 220 },
  title: { fontSize: 22, fontWeight: '600', textAlign: 'center', color: '#4B3B75', marginTop: 20 },
  subtitle: { fontSize: 15, textAlign: 'center', color: '#777', marginTop: 10 },
  button: { width: '80%', marginBottom: 80 },
  buttonInner: { paddingVertical: 15, borderRadius: 30, alignItems: 'center' },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});
