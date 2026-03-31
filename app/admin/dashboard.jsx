import { View, Text, Button } from 'react-native';
import { useAuthContext } from '../../src/context/AuthContext';

export default function AdminDashboard() {
  const { logout, user } = useAuthContext();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>Dashboard Admin</Text>
      <Text>{user?.email}</Text>
      <Button title="Cerrar sesión" onPress={logout} />
    </View>
  );
}