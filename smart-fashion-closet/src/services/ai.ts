import * as FileSystem from 'expo-file-system';

const labelKeywords: Record<string, string[]> = {
  dress: ['dress', 'gown'],
  shirt: ['shirt', 't-shirt', 'top', 'tee', 'blouse'],
  pants: ['trousers', 'pants', 'jeans'],
  skirt: ['skirt'],
  shoes: ['shoe', 'sneaker', 'heel', 'boot'],
  outerwear: ['jacket', 'coat', 'hoodie', 'sweater', 'cardigan'],
  bag: ['bag', 'purse'],
};

export async function categorizeClothingImage(uri: string): Promise<string> {
  try {
    // Placeholder logic for MVP: use filename heuristics; real impl would call Vision API
    const lower = uri.toLowerCase();
    for (const [cat, keys] of Object.entries(labelKeywords)) {
      if (keys.some(k => lower.includes(k))) return cat;
    }
    // simple content-based heuristic: file size as entropy proxy (toy example)
    const info = await FileSystem.getInfoAsync(uri);
    if ('size' in info && typeof info.size === 'number') {
      const n = info.size % 7;
      return Object.keys(labelKeywords)[n] ?? 'top';
    }
    return 'top';
  } catch {
    return 'top';
  }
}

