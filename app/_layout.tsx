import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Страницы роутера подключаются автоматически */}
    </Stack>
  );
}
