import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Index() {
  const [route, setRoute] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('auth_token');
      setRoute(token ? '/(tabs)' : '/(auth)/login');
    })();
  }, []);

  if (!route) return null;
  return <Redirect href={route as any} />;
}

