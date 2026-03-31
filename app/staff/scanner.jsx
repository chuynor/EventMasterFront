import { View, Text, Button } from 'react-native';
import { router } from 'expo-router';

export default function ScannerScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text>Escáner QR Staff</Text>
      <Button title="Simular ticket válido" onPress={() => router.push('/(staff)/result')} />
    </View>
  );
}