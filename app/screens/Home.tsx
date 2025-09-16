import { Text, View } from "react-native";
import { Link } from "expo-router";

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center bg-white dark:bg-black p-6">
      <Text className="text-2xl font-bold text-blue-600 dark:text-blue-300 mb-6">
        Hello, RN + Expo + NativeWind + TS
      </Text>

      <Link href="/profile" asChild>
        <Text className="px-4 py-2 rounded bg-blue-600 text-white mb-3">Ir para Perfil</Text>
      </Link>

      <Link href="/calculator" asChild>
        <Text className="px-4 py-2 rounded bg-green-600 text-white">Ir para Calculadora</Text>
      </Link>
    </View>
  );
}
