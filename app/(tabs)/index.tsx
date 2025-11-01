import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function TabOneScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <LinearGradient colors={['#b7d3ff', '#d8c8ff']} style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.logoContainer}>
            <Image source={require('../../assets/images/logo.png')} style={styles.logo} />
          </View>
          <View style={styles.profileContainer}>
            <TouchableOpacity style={styles.langBtn}>
              <Text style={styles.langText}>KZ ▾</Text>
            </TouchableOpacity>
            <Image
              source={{ uri: 'https://randomuser.me/api/portraits/men/75.jpg' }}
              style={styles.avatar}
            />
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#aaa" />
          <TextInput placeholder="Что почистить?" style={styles.searchInput} placeholderTextColor="#aaa" />
          <Ionicons name="camera-outline" size={20} color="#aaa" />
        </View>

        {/* Delivery Info */}
        <View style={styles.deliveryInfo}>
          <Text style={styles.deliveryTitle}>Самовывоз и доставка день в день</Text>
          <Text style={styles.deliverySubtitle}>Бесплатно от 5000₸</Text>
          <TouchableOpacity style={styles.pickupBtn}>
            <Text style={styles.pickupText}>Оформить самовывоз</Text>
          </TouchableOpacity>
          <Image source={require('../../assets/images/brush.png')} style={styles.brush} />
        </View>
      </LinearGradient>

      {/* Courier Status */}
      <View style={styles.statusContainer}>
        <View style={styles.statusLeft}>
          <Image
            source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }}
            style={styles.statusAvatar}
          />
          <View>
            <Text style={styles.statusNumber}>№ 1242</Text>
            <Text style={styles.statusDesc}>Курьер в пути (12 мин)</Text>
          </View>
        </View>
        <View style={styles.statusButtons}>
          <TouchableOpacity style={styles.trackBtn}>
            <Text style={styles.trackText}>Отслеживать</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.chatBtn}>
            <Ionicons name="chatbubble-ellipses-outline" size={18} color="#fff" />
            <Text style={styles.chatText}>Чат</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Promo & Advice */}
      <View style={styles.infoContainer}>
        <View style={styles.infoCard}>
          <Ionicons name="time-outline" size={20} color="#6A5AE0" />
          <View>
            <Text style={styles.infoLabel}>Ближайшее окно</Text>
            <Text style={styles.infoText}>Сегодня 18:00–20:00</Text>
          </View>
        </View>
        <View style={styles.infoRight}>
          <TouchableOpacity>
            <Text style={styles.infoLink}>Промокоды</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.infoLink}>Советы по чистке</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Categories */}
      <Text style={styles.sectionTitle}>Категории</Text>
      <View style={styles.categories}>
        <CategoryCard title="Обувь" price="от 2000₸" icon="ios-footsteps-outline" />
        <CategoryCard title="Ковры" price="от 2500₸" icon="ios-grid-outline" />
        <CategoryCard title="Шторы" price="от 500₸" icon="ios-albums-outline" />
        <CategoryCard title="Мебель" price="от 2000₸" icon="ios-bed-outline" />
      </View>

      {/* Subscription */}
      <LinearGradient colors={['#6A5AE0', '#A18CFF']} style={styles.subCard}>
        <Text style={styles.subTitle}>Подписка Domok +</Text>
        <Text style={styles.subText}>-15%, бесплатный самовывоз и приоритетные слоты</Text>
        <TouchableOpacity style={styles.subBtn}>
          <Text style={styles.subBtnText}>Оформить за 30 дней</Text>
        </TouchableOpacity>
      </LinearGradient>
    </ScrollView>
  );
}

const CategoryCard = ({ title, price, icon }: any) => (
  <TouchableOpacity style={styles.categoryCard}>
    <Ionicons name={icon} size={22} color="#6A5AE0" />
    <View>
      <Text style={styles.categoryTitle}>{title}</Text>
      <Text style={styles.categoryPrice}>{price}</Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8faff',
  },
  scrollContent: {
    paddingBottom: 120, // 🔥 Добавлен отступ, чтобы контент не прятался за табами
  },
  header: {
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    padding: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoContainer: { flexDirection: 'row', alignItems: 'center' },
  logo: { width: 100, height: 50, marginRight: 6 },
  logoText: { fontWeight: 'bold', fontSize: 20, color: '#fff' },
  profileContainer: { flexDirection: 'row', alignItems: 'center' },
  langBtn: {
    backgroundColor: '#fff',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginRight: 10,
  },
  langText: { color: '#6A5AE0', fontWeight: '600' },
  avatar: { width: 35, height: 35, borderRadius: 20 },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 15,
  },
  searchInput: { flex: 1, marginHorizontal: 8, color: '#000' },
  deliveryInfo: {
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 15,
    padding: 20,
    overflow: 'hidden',
    height: 160, // 🔥 немного увеличено для лучшего баланса
  },
  deliveryTitle: { color: '#1e1e1e', fontWeight: '700', fontSize: 18 },
  deliverySubtitle: { color: '#4a4a4a', marginTop: 4 },
  pickupBtn: {
    backgroundColor: '#5a68f0',
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 12,
    alignItems: 'center',
  },
  pickupText: { color: '#fff', fontWeight: '600' },
  brush: {
    position: 'absolute',
    right: 10,
    top: 10,
    width: 90,
    height: 70,
    opacity: 0.9,
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  statusLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  statusAvatar: { width: 45, height: 45, borderRadius: 25 },
  statusNumber: { fontWeight: '700', fontSize: 16 },
  statusDesc: { color: '#666' },
  statusButtons: { justifyContent: 'space-between', marginLeft: 'auto' },
  trackBtn: {
    backgroundColor: '#ebe9ff',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  trackText: { color: '#6A5AE0', fontWeight: '600' },
  chatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6A5AE0',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    gap: 4,
  },
  chatText: { color: '#fff', fontWeight: '600' },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginTop: 20,
  },
  infoCard: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 12,
    padding: 12,
    flex: 1,
  },
  infoLabel: { color: '#555' },
  infoText: { fontWeight: '700', color: '#000' },
  infoRight: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginLeft: 10,
    justifyContent: 'space-between',
  },
  infoLink: { color: '#6A5AE0', fontWeight: '600' },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 10,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'center',
  },
  categoryCard: {
    width: '45%',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  categoryTitle: { fontWeight: '700', fontSize: 15 },
  categoryPrice: { color: '#777', fontSize: 13 },
  subCard: {
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
  },
  subTitle: { color: '#fff', fontSize: 17, fontWeight: '700' },
  subText: { color: '#f0f0f0', marginVertical: 8 },
  subBtn: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  subBtnText: { color: '#6A5AE0', fontWeight: '700' },
});
