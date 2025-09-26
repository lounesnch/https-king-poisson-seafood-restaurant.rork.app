import { TouchableOpacity, Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';

export function GlowButton({ label, onPress, disabled }: { label: string; onPress: () => void; disabled?: boolean }) {
  const { colors, typography } = useTheme();
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled} activeOpacity={0.85} style={{ borderRadius: 999 }}>
      <View
        style={{
          borderRadius: 999,
          paddingVertical: 12,
          paddingHorizontal: 18,
          backgroundColor: disabled ? '#EEE' : colors.primary,
          shadowColor: colors.primary,
          shadowOpacity: 0.6,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 6 },
          elevation: 6,
        }}
      >
        <Text style={{ color: 'white', fontFamily: typography.semiBold, textAlign: 'center' }}>{label}</Text>
      </View>
    </TouchableOpacity>
  );
}

