import { Text, View } from "react-native";
import "./globals.css";
import {useFonts} from "expo-font";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-3xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
    </View>
  );
}
