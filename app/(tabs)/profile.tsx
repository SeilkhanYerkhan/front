import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  Modal,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
  const [visibleModal, setVisibleModal] = useState<string | null>(null);
  const [name, setName] = useState("Алексей");
  const [phone, setPhone] = useState("+7 777 123 45 67");
  const [address, setAddress] = useState("ул. Байзакова 30, дом 1");

  const openModal = (type: string) => setVisibleModal(type);
  const closeModal = () => setVisibleModal(null);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient colors={["#b8d3ff", "#d5c8ff"]} style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatarWrapper}>
            <Image
              source={{ uri: "https://randomuser.me/api/portraits/men/32.jpg" }}
              style={styles.avatar}
            />
            <TouchableOpacity
              style={styles.editIcon}
              onPress={() => openModal("photo")}
            >
              <Ionicons name="pencil" size={14} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.phone}>{phone}</Text>

          <View style={styles.subscription}>
            <Text style={styles.subscriptionText}>
              Domok+ активно до 12 ноября
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Quick Actions */}
      <View style={styles.actionGrid}>
        <ActionButton icon="bag-handle-outline" label="Мои заказы" />
        <ActionButton
          icon="notifications-outline"
          label="Уведомления"
          onPress={() => openModal("notifications")}
        />
        <ActionButton icon="heart-outline" label="Советы" />
        <ActionButton
          icon="log-out-outline"
          label="Выйти"
          onPress={() => openModal("logout")}
        />
      </View>

      {/* Payment & Address */}
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.rowItem}
          onPress={() => openModal("payment")}
        >
          <Ionicons name="card-outline" size={20} color="#6A5AE0" />
          <Text style={styles.rowText}>Способы оплаты</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.rowItem}
          onPress={() => openModal("address")}
        >
          <Ionicons name="location-outline" size={20} color="#6A5AE0" />
          <Text style={styles.rowText}>Мои адреса</Text>
        </TouchableOpacity>
      </View>

      {/* Bonuses */}
      <TouchableOpacity style={styles.listItem}>
        <Ionicons name="gift-outline" size={20} color="#6A5AE0" />
        <Text style={styles.listText}>Бонусы и промокоды</Text>
      </TouchableOpacity>

      {/* Settings */}
      <View style={styles.settings}>
        <SettingItem
          icon="language-outline"
          text="Язык приложения"
          onPress={() => openModal("language")}
        />
        <SettingItem icon="help-circle-outline" text="Частые вопросы" />
        <SettingItem
          icon="lock-closed-outline"
          text="Политика конфиденциальности"
        />
        <SettingItem icon="document-text-outline" text="Протоколы активации" />
      </View>

      {/* Модальное окно */}
      <CustomModal
        type={visibleModal}
        onClose={closeModal}
        name={name}
        setName={setName}
        phone={phone}
        setPhone={setPhone}
        address={address}
        setAddress={setAddress}
      />
    </ScrollView>
  );
}

// 🔹 Компонент модального окна
const CustomModal = ({
  type,
  onClose,
  name,
  setName,
  phone,
  setPhone,
  address,
  setAddress,
}: any) => {
  if (!type) return null;

  const renderContent = () => {
    switch (type) {
      case "logout":
        return (
          <>
            <Text style={styles.modalTitle}>
              Вы точно хотите выйти из аккаунта?
            </Text>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <TouchableOpacity
                style={[styles.modalGradient, { flex: 1, backgroundColor: "#eee" }]}
                onPress={onClose}
              >
                <Text style={[styles.modalButtonText, { color: "#333" }]}>
                  Отменить
                </Text>
              </TouchableOpacity>
              <LinearGradient
                colors={["#7DB6FF", "#B36CFF"]}
                style={[styles.modalGradient, { flex: 1 }]}
              >
                <Text style={styles.modalButtonText}>Выйти</Text>
              </LinearGradient>
            </View>
          </>
        );

      case "notifications":
        return (
          <>
            <Text style={styles.modalTitle}>Уведомления</Text>
            {["Включено", "Выключено"].map((opt, i) => (
              <TouchableOpacity key={i} style={styles.modalOption}>
                <Text style={styles.modalOptionText}>{opt}</Text>
              </TouchableOpacity>
            ))}
            <LinearGradient
              colors={["#7DB6FF", "#B36CFF"]}
              style={styles.modalGradient}
            >
              <Text style={styles.modalButtonText}>Выбрать</Text>
            </LinearGradient>
          </>
        );

      case "photo":
        return (
          <>
            <Text style={styles.modalTitle}>Изменить фотографию</Text>
            {["Сделать фото", "Выбрать из файлов", "Удалить фото"].map(
              (opt, i) => (
                <TouchableOpacity key={i} style={styles.modalOption}>
                  <Text style={styles.modalOptionText}>{opt}</Text>
                </TouchableOpacity>
              )
            )}
          </>
        );

      case "address":
        return (
          <>
            <Text style={styles.modalTitle}>Добавить адрес</Text>
            <View style={styles.addressRow}>
              <Text style={{ fontSize: 14, fontWeight: "500" }}>Адрес</Text>
              <TouchableOpacity style={styles.addButton}>
                <Text style={{ color: "#6A5AE0", fontWeight: "600" }}>+</Text>
              </TouchableOpacity>
            </View>
            <TextInput
              style={styles.input}
              value={address}
              onChangeText={setAddress}
            />
          </>
        );

      case "payment":
        return (
          <>
            <Text style={styles.modalTitle}>Способ оплаты</Text>
            <TouchableOpacity style={styles.paymentOption}>
              <Text style={{ fontSize: 15 }}>+ Добавить карту</Text>
              <Image
                source={{
                  uri: "https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg",
                }}
                style={{ width: 50, height: 20 }}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </>
        );

      case "language":
        return (
          <>
            <Text style={styles.modalTitle}>Предлагаемые языки</Text>
            {["Русский", "Қазақша"].map((lang, i) => (
              <TouchableOpacity key={i} style={styles.modalOption}>
                <Text style={styles.modalOptionText}>{lang}</Text>
              </TouchableOpacity>
            ))}
          </>
        );

      default:
        return null;
    }
  };

  return (
    <Modal transparent animationType="fade" visible={!!type}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>{renderContent()}</View>
      </View>
    </Modal>
  );
};

// 🔹 Вспомогательные компоненты
const ActionButton = ({ icon, label, onPress }: any) => (
  <TouchableOpacity style={styles.actionButton} onPress={onPress}>
    <Ionicons name={icon} size={24} color="#6A5AE0" />
    <Text style={styles.actionText}>{label}</Text>
  </TouchableOpacity>
);

const SettingItem = ({ icon, text, onPress }: any) => (
  <TouchableOpacity style={styles.settingItem} onPress={onPress}>
    <Ionicons name={icon} size={20} color="#6A5AE0" />
    <Text style={styles.settingText}>{text}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8faff" },
  header: {
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingVertical: 40,
    alignItems: "center",
  },
  avatarContainer: { alignItems: "center" },
  avatarWrapper: { position: "relative" },
  avatar: { width: 90, height: 90, borderRadius: 50 },
  editIcon: {
    position: "absolute",
    right: 0,
    bottom: 0,
    backgroundColor: "#6A5AE0",
    borderRadius: 12,
    padding: 4,
  },
  name: { fontSize: 20, fontWeight: "700", marginTop: 10, color: "#1E1E1E" },
  phone: { color: "#555", marginBottom: 6 },
  subscription: {
    backgroundColor: "#6A5AE0",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginTop: 6,
  },
  subscriptionText: { color: "#fff", fontSize: 13 },
  actionGrid: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  actionButton: {
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingVertical: 16,
    width: 75,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  actionText: { marginTop: 6, fontSize: 13, fontWeight: "500", color: "#1e1e1e" },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginTop: 25,
  },
  rowItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    flex: 1,
    marginHorizontal: 4,
    elevation: 1,
  },
  rowText: { marginLeft: 8, fontSize: 14, fontWeight: "500" },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 20,
    marginTop: 15,
    elevation: 1,
  },
  listText: { marginLeft: 8, fontSize: 15, fontWeight: "500" },
  settings: { marginHorizontal: 20, marginTop: 25 },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  settingText: { marginLeft: 10, fontSize: 15, color: "#1e1e1e" },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 15,
    textAlign: "center",
  },
  modalOption: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 12,
    marginVertical: 5,
  },
  modalOptionText: { fontSize: 16, color: "#333", textAlign: "center" },
  modalGradient: {
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  modalButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  addressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  addButton: {
    borderWidth: 1,
    borderColor: "#6A5AE0",
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 10,
  },
  paymentOption: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
