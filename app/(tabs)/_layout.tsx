import { Tabs } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { View } from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 80,
          borderTopWidth: 0,
          backgroundColor: 'transparent',
          position: 'absolute',
          borderTopLeftRadius: 40,
          borderTopRightRadius: 40,
          elevation: 0,
        },
        tabBarBackground: () => (
          <LinearGradient
            colors={['#7DB6FF', '#B36CFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              flex: 1,
              borderTopLeftRadius: 40,
              borderTopRightRadius: 40,
            }}
          />
        ),
      }}
    >
      {/* Главная */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Главная',
          tabBarIcon: ({ focused }) => (
            <View
              style={{
                backgroundColor: focused ? 'white' : 'transparent',
                borderRadius: 50,
                padding: 10,
              }}
            >
              <Ionicons
                name="home"
                size={28}
                color={focused ? '#B36CFF' : 'white'}
              />
            </View>
          ),
        }}
      />

      {/* Меню */}
      <Tabs.Screen
        name="menu"
        options={{
          title: 'Меню',
          tabBarIcon: ({ focused }) => (
            <MaterialCommunityIcons
              name="view-grid"
              size={28}
              color={focused ? 'white' : 'white'}
            />
          ),
        }}
      />

      {/* Календарь */}
      <Tabs.Screen
        name="calendar"
        options={{
          title: 'Календарь',
          tabBarIcon: ({ focused }) => (
            <FontAwesome
              name="calendar-check-o"
              size={26}
              color={focused ? 'white' : 'white'}
            />
          ),
        }}
      />

      {/* Профиль */}
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Профиль',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="person"
              size={28}
              color={focused ? 'white' : 'white'}
            />
          ),
        }}
      />
    </Tabs>
  );
}
