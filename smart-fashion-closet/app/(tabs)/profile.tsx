import { View, Text } from 'react-native';
import { FloralBackground } from '../../src/ui/FloralBackground';
import { useTheme } from '../../src/theme/ThemeProvider';
import { useAuth } from '../../src/context/AuthProvider';
import { GlowButton } from '../../src/ui/GlowButton';

export default function ProfileScreen() {
  const { colors, typography } = useTheme();
  const { user, logout } = useAuth();
  return (
    <View style={{ flex: 1 }}>
      <FloralBackground />
      <View style={{ paddingTop: 56, paddingHorizontal: 16 }}>
        <Text style={{ fontFamily: typography.semiBold, fontSize: 22, color: colors.primary, marginBottom: 12 }}>Profile</Text>
        <Text style={{ fontFamily: typography.regular, color: colors.textMuted, marginBottom: 12 }}>{user?.email}</Text>
        <GlowButton label="Log out" onPress={logout} />
      </View>
    </View>
  );
}

