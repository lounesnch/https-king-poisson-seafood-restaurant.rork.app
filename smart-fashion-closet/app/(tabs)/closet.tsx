import { useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { FloralBackground } from '../../src/ui/FloralBackground';
import { GlowButton } from '../../src/ui/GlowButton';
import * as ImagePicker from 'expo-image-picker';
import { addWardrobeItem } from '../../src/services/wardrobe';
import { useTheme } from '../../src/theme/ThemeProvider';
import { useAuth } from '../../src/context/AuthProvider';

type WardrobeItem = { id: string; uri: string; category: string };

export default function ClosetScreen() {
  const [items, setItems] = useState<WardrobeItem[]>([]);
  const { colors, typography } = useTheme();
  const { user } = useAuth();

  async function handleAdd() {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.8 });
    if (res.canceled || !res.assets?.length) return;
    const uri = res.assets[0].uri;
    if (!user) return;
    const result = await addWardrobeItem(uri, user.uid);
    setItems(prev => [{ id: String(Date.now()), uri, category: result.category }, ...prev]);
  }

  return (
    <View style={{ flex: 1 }}>
      <FloralBackground />
      <View style={{ padding: 16, paddingTop: 56 }}>
        <Text style={{ fontFamily: typography.semiBold, fontSize: 22, color: colors.primary, marginBottom: 12 }}>Your Closet</Text>
        <GlowButton label="Add item" onPress={handleAdd} />
      </View>
      <FlatList
        contentContainerStyle={{ padding: 16, paddingTop: 8 }}
        data={items}
        keyExtractor={i => i.id}
        numColumns={2}
        columnWrapperStyle={{ gap: 12 }}
        renderItem={({ item }) => (
          <View style={{ backgroundColor: 'white', borderRadius: 16, overflow: 'hidden', marginBottom: 12, flex: 1 }}>
            <Image source={{ uri: item.uri }} style={{ width: '100%', aspectRatio: 1 }} />
            <Text style={{ padding: 10, fontFamily: typography.regular, color: colors.textMuted }}>{item.category}</Text>
          </View>
        )}
      />
    </View>
  );
}

