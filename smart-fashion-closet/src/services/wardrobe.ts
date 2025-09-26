import { db, storage } from './firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import * as FileSystem from 'expo-file-system';
import { categorizeClothingImage } from './ai';

export async function addWardrobeItem(localUri: string, userId: string) {
  const base64 = await FileSystem.readAsStringAsync(localUri, { encoding: FileSystem.EncodingType.Base64 });
  const path = `wardrobe/${userId}/${Date.now()}.jpg`;
  const storageRef = ref(storage, path);
  // Use uploadString to avoid atob in RN
  const { uploadString } = await import('firebase/storage');
  await uploadString(storageRef, base64, 'base64', { contentType: 'image/jpeg' });
  const url = await getDownloadURL(storageRef);
  const category = await categorizeClothingImage(localUri);
  await addDoc(collection(db, 'wardrobe'), {
    userId,
    url,
    category,
    createdAt: serverTimestamp(),
  });
  return { url, category };
}

