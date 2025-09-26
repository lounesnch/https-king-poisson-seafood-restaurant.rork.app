import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import * as Crypto from 'expo-crypto';

type User = { id: string; name: string; email: string; passwordHash: string };

const USERS_KEY = 'users';
const TOKEN_KEY = 'auth_token';

async function getUsers(): Promise<User[]> {
  const raw = await AsyncStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

async function setUsers(users: User[]): Promise<void> {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
}

async function hashPassword(password: string): Promise<string> {
  return await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, password);
}

export async function signUp(name: string, email: string, password: string): Promise<void> {
  const users = await getUsers();
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) throw new Error('Email already registered');
  const passwordHash = await hashPassword(password);
  const newUser: User = { id: String(Date.now()), name, email, passwordHash };
  await setUsers([newUser, ...users]);
  await login(email, password);
}

export async function login(email: string, password: string): Promise<void> {
  const users = await getUsers();
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) throw new Error('Invalid credentials');
  const passwordHash = await hashPassword(password);
  if (passwordHash !== user.passwordHash) throw new Error('Invalid credentials');
  const token = `${user.id}:${Date.now()}`;
  await AsyncStorage.setItem(TOKEN_KEY, token);
  await SecureStore.setItemAsync('current_user', JSON.stringify({ id: user.id, name: user.name, email: user.email }));
}

export async function logout(): Promise<void> {
  await AsyncStorage.removeItem(TOKEN_KEY);
  await SecureStore.deleteItemAsync('current_user');
}

export async function getCurrentUser(): Promise<{ id: string; name: string; email: string } | null> {
  const val = await SecureStore.getItemAsync('current_user');
  return val ? JSON.parse(val) : null;
}

export async function isAuthenticated(): Promise<boolean> {
  const token = await AsyncStorage.getItem(TOKEN_KEY);
  return !!token;
}