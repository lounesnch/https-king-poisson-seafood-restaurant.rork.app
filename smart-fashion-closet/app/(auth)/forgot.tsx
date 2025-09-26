import { Link } from 'expo-router';
import { useState } from 'react';
import { View, Text, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { useTheme } from '../../src/theme/ThemeProvider';
import { FloralBackground } from '../../src/ui/FloralBackground';
import { GlowButton } from '../../src/ui/GlowButton';
import { useAuth } from '../../src/context/AuthProvider';

export default function ForgotScreen() {
  const { colors, typography } = useTheme();
  const { reset } = useAuth();
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState('');

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <FloralBackground />
      <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 24 }}>
        <Text style={{ fontFamily: typography.semiBold, fontSize: 26, color: colors.primary, marginBottom: 8 }}>Reset password</Text>
        <Text style={{ fontFamily: typography.regular, fontSize: 14, color: colors.textMuted, marginBottom: 24 }}>We will email you a link</Text>

        <View style={{ backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: 16, padding: 16, gap: 12 }}>
          <TextInput placeholder="Email" placeholderTextColor={colors.placeholder} autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} style={{ backgroundColor: 'white', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontFamily: typography.regular, borderWidth: 1, borderColor: colors.border }} />
          <GlowButton label="Send link" onPress={async () => { await reset(email); setSent(true); }} />
          {sent && <Text style={{ color: colors.link, fontFamily: typography.regular, textAlign: 'center' }}>Reset link sent</Text>}
          <Link href="/(auth)/login" style={{ color: colors.link, fontFamily: typography.regular, textAlign: 'center' }}>Back to login</Link>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

