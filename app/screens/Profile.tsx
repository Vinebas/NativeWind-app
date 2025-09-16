import React from "react";
import { View, Text, Image, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Profile(): JSX.Element {
  const router = useRouter();

  return (
    <View className="flex-1 items-center justify-center bg-white dark:bg-black p-6">
      <Image
        source={require("../../assets/icon.png")}
        style={{ width: 110, height: 110, borderRadius: 9999, marginBottom: 16 }}
      />
      <Text className="text-2xl font-bold mb-1">Perfil de Usuário</Text>
      <Text className="text-sm text-gray-500 mb-4">Vinícius • Minas Gerais • ADS</Text>

      <View style={{ width: "100%", gap: 8 }}>
        <Button title="Voltar" onPress={() => router.back()} />
      </View>
    </View>
  );
}
