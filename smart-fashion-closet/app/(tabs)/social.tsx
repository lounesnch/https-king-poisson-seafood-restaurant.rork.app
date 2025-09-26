import { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { FloralBackground } from '../../src/ui/FloralBackground';
import { GlowButton } from '../../src/ui/GlowButton';
import { useTheme } from '../../src/theme/ThemeProvider';
import { useAuth } from '../../src/context/AuthProvider';
import { createPost, likePost, votePost } from '../../src/services/social';

type Post = { id: string; uri: string; likes: number; votes?: { a: number; b: number } };

export default function SocialScreen() {
  const { colors, typography } = useTheme();
  const [posts, setPosts] = useState<Post[]>([]);
  const { user } = useAuth();
  useEffect(() => {
    // TODO: subscribe to Firestore feed; for MVP we keep local state
  }, []);

  async function addMockPost() {
    if (!user) return;
    const id = await createPost(user.uid, 'https://picsum.photos/seed/' + Date.now() + '/600/800');
    setPosts(prev => [{ id, uri: 'https://picsum.photos/seed/' + id + '/600/800', likes: 0, votes: { a: 0, b: 0 } }, ...prev]);
  }

  async function like(id: string) {
    await likePost(id);
    setPosts(prev => prev.map(p => (p.id === id ? { ...p, likes: p.likes + 1 } : p)));
  }

  async function vote(id: string, option: 'a' | 'b') {
    await votePost(id, option);
    setPosts(prev => prev.map(p => (p.id === id && p.votes ? { ...p, votes: { ...p.votes, [option]: p.votes[option] + 1 } } : p)));
  }

  return (
    <View style={{ flex: 1 }}>
      <FloralBackground />
      <View style={{ paddingTop: 56, paddingHorizontal: 16 }}>
        <Text style={{ fontFamily: typography.semiBold, fontSize: 22, color: colors.primary, marginBottom: 12 }}>Social Closet</Text>
        <GlowButton label="Add sample post" onPress={addMockPost} />
      </View>
      <FlatList
        contentContainerStyle={{ padding: 16, paddingTop: 8 }}
        data={posts}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={{ backgroundColor: 'white', borderRadius: 16, overflow: 'hidden', marginBottom: 12 }}>
            <Image source={{ uri: item.uri }} style={{ width: '100%', aspectRatio: 3 / 4 }} />
            <View style={{ padding: 12, gap: 8 }}>
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <TouchableOpacity onPress={() => like(item.id)} style={{ paddingVertical: 8, paddingHorizontal: 12, borderRadius: 12, backgroundColor: colors.primarySoft }}>
                  <Text style={{ color: colors.primary, fontFamily: typography.semiBold }}>Like ({item.likes})</Text>
                </TouchableOpacity>
              </View>
              {item.votes && (
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <TouchableOpacity onPress={() => vote(item.id, 'a')} style={{ paddingVertical: 8, paddingHorizontal: 12, borderRadius: 12, backgroundColor: 'white', borderWidth: 1, borderColor: colors.border }}>
                    <Text style={{ color: colors.textMuted, fontFamily: typography.regular }}>Vote A ({item.votes.a})</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => vote(item.id, 'b')} style={{ paddingVertical: 8, paddingHorizontal: 12, borderRadius: 12, backgroundColor: 'white', borderWidth: 1, borderColor: colors.border }}>
                    <Text style={{ color: colors.textMuted, fontFamily: typography.regular }}>Vote B ({item.votes.b})</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        )}
      />
    </View>
  );
}

