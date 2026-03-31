import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { router } from 'expo-router';
import { useAuthContext } from '../src/context/AuthContext';

export default function Index() {
  const { user, loadingSession } = useAuthContext();

  useEffect(() => {
    if (loadingSession) return;

    if (!user) {
      router.replace('/login');
      return;
    }

    if (user.role === 'user') {
      router.replace('/(user)/home');
      return;
    }

    if (user.role === 'staff') {
      router.replace('/(staff)/home');
      return;
    }

    if (user.role === 'admin') {
      router.replace('/(admin)/dashboard');
      return;
    }

    router.replace('/login');
  }, [user, loadingSession]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" />
    </View>
  );
}