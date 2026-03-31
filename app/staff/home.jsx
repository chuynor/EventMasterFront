import { View, Text, Button } from 'react-native';
import { router } from 'expo-router';
import { useAuthContext } from '../../src/context/AuthContext';

export default function StaffHome() {
  const { logout, user } = useAuthContext();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>Home Staff</Text>
      <Text>{user?.email}</Text>

      <Button title="Ir al escáner" onPress={() => router.push('/(staff)/scanner')} />
      <Button title="Cerrar sesión" onPress={logout} />
    </View>
  );
}