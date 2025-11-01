import React, { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TouchableWithoutFeedback,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

/**
 * options: [{ label: string, value: any, selected?: boolean }]
 * onSelect: (value) => void
 */
export default function CustomBottomSheetModal({
  visible = false,
  onClose = () => {},
  title = "",
  options = [],
  onSelect = () => {},
}) {
  // локальный selectedValue для мгновенного отражения выбора в UI
  const [selectedValue, setSelectedValue] = useState(
    options.find((o) => o.selected)?.value ?? null
  );

  // если options меняются извне — синхронизируем selectedValue
  useEffect(() => {
    const pre = options.find((o) => o.selected);
    setSelectedValue(pre ? pre.value : null);
  }, [options]);

  // безопасный обработчик нажатия на опцию
  const handleSelect = (value) => {
    setSelectedValue(value);
    // защищённый вызов, если onSelect не был передан
    try {
      onSelect?.(value);
    } catch (e) {
      // на всякий случай — логируем, но не ломаем UI
      // console.warn("onSelect error:", e);
    }
  };

  // рендер опции (FlatList + keyExtractor более устойчивы)
  const renderOption = ({ item }) => {
    const isSelected = item.value === selectedValue;
    return (
      <TouchableOpacity
        style={[styles.option, isSelected && styles.selectedOption]}
        onPress={() => handleSelect(item.value)}
      >
        <Text style={styles.optionText}>{item.label}</Text>
        {isSelected && <Ionicons name="checkmark" size={20} color="#6D4AFF" />}
      </TouchableOpacity>
    );
  };

  return (
    <Modal transparent visible={!!visible} animationType="fade" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay} />
      </TouchableWithoutFeedback>

      <View style={styles.modal}>
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close-outline" size={26} color="#8E8E93" />
          </TouchableOpacity>
        </View>

        {/* если options пуст, покажем заглушку */}
        {(!options || options.length === 0) ? (
          <View style={{ paddingVertical: 20 }}>
            <Text style={{ color: "#666", textAlign: "center" }}>Нет вариантов</Text>
          </View>
        ) : (
          <FlatList
            data={options}
            keyExtractor={(item, idx) => `${String(item.value)}-${idx}`}
            renderItem={renderOption}
            ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
            contentContainerStyle={{ paddingBottom: 8 }}
          />
        )}

        <LinearGradient colors={["#9C6BFF", "#6D4AFF"]} style={styles.button}>
          <TouchableOpacity
            onPress={() => {
              // при нажатии "Выбрать" просто закрываем. Если нужно — можно вернуть selectedValue.
              onClose?.();
            }}
          >
            <Text style={styles.buttonText}>Выбрать</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modal: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1C1C1E",
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
  },
  selectedOption: {
    borderColor: "#6D4AFF",
    backgroundColor: "#F6F3FF",
  },
  optionText: {
    fontSize: 16,
    color: "#1C1C1E",
  },
  button: {
    marginTop: 12,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
