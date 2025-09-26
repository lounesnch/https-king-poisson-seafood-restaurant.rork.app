import { useMemo, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { FloralBackground } from '../../src/ui/FloralBackground';
import { GlowButton } from '../../src/ui/GlowButton';
import { useTheme } from '../../src/theme/ThemeProvider';

const categories = ['Casual', 'Work', 'Party'] as const;

export default function SuggestScreen() {
  const { colors, typography } = useTheme();
  const [mode, setMode] = useState<(typeof categories)[number]>('Casual');

  const suggestion = useMemo(() => {
    const templates: Record<string, string[]> = {
      Casual: [
        'White tee + high-rise jeans + sneakers',
        'Cropped cardigan + slip skirt + ballet flats',
        'Oversized shirt + mom jeans + loafers',
      ],
      Work: [
        'Blouse + midi skirt + low heels',
        'Tailored pants + knit top + loafers',
        'Shift dress + blazer + ankle boots',
      ],
      Party: [
        'Slip dress + strappy heels + mini bag',
        'Corset top + satin pants + mules',
        'Sequin cami + leather skirt + heels',
      ],
    };
    const options = templates[mode];
    return options[Math.floor(Math.random() * options.length)];
  }, [mode]);

  return (
    <View style={{ flex: 1 }}>
      <FloralBackground />
      <View style={{ paddingTop: 56, paddingHorizontal: 16 }}>
        <Text style={{ fontFamily: typography.semiBold, fontSize: 22, color: colors.primary, marginBottom: 12 }}>Outfit Suggestions</Text>
        <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
          {categories.map(c => (
            <TouchableOpacity key={c} onPress={() => setMode(c)} style={{ paddingVertical: 8, paddingHorizontal: 14, borderRadius: 16, backgroundColor: mode === c ? colors.primarySoft : 'white', borderWidth: 1, borderColor: colors.border }}>
              <Text style={{ fontFamily: typography.semiBold, color: mode === c ? colors.primary : colors.textMuted }}>{c}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={{ backgroundColor: 'white', borderRadius: 16, padding: 16 }}>
          <Text style={{ fontFamily: typography.regular, color: colors.text }}>{suggestion}</Text>
          <View style={{ height: 12 }} />
          <GlowButton label="New idea" onPress={() => setMode(prev => prev)} />
        </View>
      </View>
    </View>
  );
}

