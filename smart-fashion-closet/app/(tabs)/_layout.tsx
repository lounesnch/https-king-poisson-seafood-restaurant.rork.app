import { Tabs } from 'expo-router';
import { useTheme } from '../../src/theme/ThemeProvider';
import { View, Text } from 'react-native';

function TabLabel({ label, focused }: { label: string; focused: boolean }) {
  const { colors, typography } = useTheme();
  return (
    <View style={{ paddingVertical: 6, paddingHorizontal: 10, borderRadius: 12, backgroundColor: focused ? colors.primarySoft : 'transparent' }}>
      <Text style={{ color: focused ? colors.primary : colors.textMuted, fontFamily: typography.semiBold }}>{label}</Text>
    </View>
  );
}

export default function TabsLayout() {
  const { colors } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: 'white', borderTopColor: colors.border },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
      }}
    >
      <Tabs.Screen name="closet" options={{ title: 'Closet', tabBarLabel: ({ focused }) => <TabLabel label="Closet" focused={focused} /> }} />
      <Tabs.Screen name="suggest" options={{ title: 'Suggest', tabBarLabel: ({ focused }) => <TabLabel label="Suggest" focused={focused} /> }} />
      <Tabs.Screen name="social" options={{ title: 'Social', tabBarLabel: ({ focused }) => <TabLabel label="Social" focused={focused} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarLabel: ({ focused }) => <TabLabel label="Profile" focused={focused} /> }} />
    </Tabs>
  );
}

