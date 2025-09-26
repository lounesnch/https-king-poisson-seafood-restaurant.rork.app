import * as ImageManipulator from 'expo-image-manipulator';

const LABELS = ['Top', 'Pants', 'Dress', 'Skirt', 'Shoes', 'Outerwear', 'Accessory'];

export async function categorizeClothingImage(uri: string): Promise<string> {
  try {
    const result = await ImageManipulator.manipulateAsync(uri, [{ resize: { width: 16 } }], { compress: 0.1, base64: true });
    const base = result.base64 ?? '';
    let hash = 0;
    for (let i = 0; i < base.length; i++) hash = (hash * 31 + base.charCodeAt(i)) >>> 0;
    const category = LABELS[hash % LABELS.length];
    return category;
  } catch (e) {
    return 'Top';
  }
}

