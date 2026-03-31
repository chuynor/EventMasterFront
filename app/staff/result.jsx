import { View, Text, Button } from 'react-native';
import { router } from 'expo-router';

export default function ResultScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 10 }}>
      <Text>Acceso autorizado</Text>
      <Text>Juan Pérez</Text>
      <Text>Fila 4, Asiento 12</Text>
      <Text>Aforo actual: 142 / 200</Text>

      <Button title="Siguiente escaneo" onPress={() => router.replace('/(staff)/scanner')} />
    </View>
  );
}