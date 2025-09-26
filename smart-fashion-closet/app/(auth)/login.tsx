import { Link, router } from 'expo-router';
import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useTheme } from '../../src/theme/ThemeProvider';
import { FloralBackground } from '../../src/ui/FloralBackground';
import { GlowButton } from '../../src/ui/GlowButton';
import { useAuth } from '../../src/context/AuthProvider';

export default function LoginScreen() {
  const { colors, typography } = useTheme();
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <FloralBackground />
      <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 24 }}>
        <Text style={{ fontFamily: typography.semiBold, fontSize: 28, color: colors.primary, marginBottom: 8 }}>Smart Fashion Closet</Text>
        <Text style={{ fontFamily: typography.regular, fontSize: 14, color: colors.textMuted, marginBottom: 24 }}>Welcome back</Text>

        <View style={{ backgroundColor: 'rgba(255,255,255,0.8)', borderRadius: 16, padding: 16, gap: 12 }}>
          <TextInput
            placeholder="Email"
            placeholderTextColor={colors.placeholder}
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            style={{ backgroundColor: 'white', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontFamily: typography.regular, borderWidth: 1, borderColor: colors.border }}
          />
          <TextInput
            placeholder="Password"
            placeholderTextColor={colors.placeholder}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={{ backgroundColor: 'white', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontFamily: typography.regular, borderWidth: 1, borderColor: colors.border }}
          />

          <GlowButton label="Log in" onPress={async () => { try { setError(null); await login(email, password); router.replace('/(tabs)'); } catch (e) { setError('Check your email/password'); } }} />
          {error && <Text style={{ color: 'crimson', fontFamily: typography.regular }}>{error}</Text>}

          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Link href="/(auth)/signup" style={{ color: colors.link, fontFamily: typography.regular }}>Create account</Link>
            <Link href="/(auth)/forgot" style={{ color: colors.link, fontFamily: typography.regular }}>Forgot password</Link>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

