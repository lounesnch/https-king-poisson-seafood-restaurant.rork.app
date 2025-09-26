import { Link, router } from 'expo-router';
import { useState } from 'react';
import { View, Text, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { useTheme } from '../../src/theme/ThemeProvider';
import { FloralBackground } from '../../src/ui/FloralBackground';
import { GlowButton } from '../../src/ui/GlowButton';
import { useAuth } from '../../src/context/AuthProvider';

export default function SignupScreen() {
  const { colors, typography } = useTheme();
  const { signup } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <FloralBackground />
      <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 24 }}>
        <Text style={{ fontFamily: typography.semiBold, fontSize: 26, color: colors.primary, marginBottom: 8 }}>Create your account</Text>
        <Text style={{ fontFamily: typography.regular, fontSize: 14, color: colors.textMuted, marginBottom: 24 }}>Join the community</Text>

        <View style={{ backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: 16, padding: 16, gap: 12 }}>
          <TextInput placeholder="Name" placeholderTextColor={colors.placeholder} value={name} onChangeText={setName} style={{ backgroundColor: 'white', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontFamily: typography.regular, borderWidth: 1, borderColor: colors.border }} />
          <TextInput placeholder="Email" placeholderTextColor={colors.placeholder} autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} style={{ backgroundColor: 'white', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontFamily: typography.regular, borderWidth: 1, borderColor: colors.border }} />
          <TextInput placeholder="Password" placeholderTextColor={colors.placeholder} secureTextEntry value={password} onChangeText={setPassword} style={{ backgroundColor: 'white', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontFamily: typography.regular, borderWidth: 1, borderColor: colors.border }} />

          <GlowButton label="Sign up" onPress={async () => { try { setError(null); await signup(email, password); router.replace('/(tabs)'); } catch (e) { setError('Unable to sign up'); } }} />
          {error && <Text style={{ color: 'crimson', fontFamily: typography.regular }}>{error}</Text>}
          <Link href="/(auth)/login" style={{ color: colors.link, fontFamily: typography.regular, textAlign: 'center' }}>I already have an account</Link>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

