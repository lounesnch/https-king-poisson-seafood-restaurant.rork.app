import { db } from './firebase';
import { addDoc, collection, increment, serverTimestamp, updateDoc, doc } from 'firebase/firestore';

export async function createPost(userId: string, imageUrl: string) {
  const ref = await addDoc(collection(db, 'posts'), {
    userId,
    imageUrl,
    likes: 0,
    votes: { a: 0, b: 0 },
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function likePost(postId: string) {
  await updateDoc(doc(db, 'posts', postId), { likes: increment(1) });
}

export async function votePost(postId: string, option: 'a' | 'b') {
  await updateDoc(doc(db, 'posts', postId), { [`votes.${option}`]: increment(1) });
}

