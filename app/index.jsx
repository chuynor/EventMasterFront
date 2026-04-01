import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  return (
    <View>
      <Text>Home</Text>
      <Button title="Go to Login" onPress={() => router.push("/login")} />
    </View>
  );
}