import { Pressable, Text, View } from "react-native";
import { Icon } from "./Icon";
import { colors } from "@/constants/theme";

type PinKeypadProps = {
  pin: string;
  maxLength?: number;
  onChange: (pin: string) => void;
};

const ROWS = [
  ["1", "2", "3"],
  ["4", "5", "6"],
  ["7", "8", "9"],
  ["", "0", "del"],
] as const;

export function PinKeypad({ pin, maxLength = 6, onChange }: PinKeypadProps) {
  const handlePress = (key: string) => {
    if (key === "del") {
      onChange(pin.slice(0, -1));
      return;
    }
    if (!key || pin.length >= maxLength) return;
    onChange(pin + key);
  };

  return (
    <View className="w-full">
      <View className="flex-row justify-center gap-4 mb-8">
        {Array.from({ length: maxLength }).map((_, i) => (
          <View
            key={i}
            className={`w-5 h-5 rounded-full border-2 ${i < pin.length ? "bg-primary border-primary" : "border-outline bg-transparent"}`}
          />
        ))}
      </View>
      <View className="w-full gap-3">
        {ROWS.map((row, rowIndex) => (
          <View key={rowIndex} className="flex-row w-full gap-3">
            {row.map((key, colIndex) => (
              <Pressable
                key={`${rowIndex}-${colIndex}`}
                onPress={() => handlePress(key)}
                disabled={!key}
                className={`flex-1 aspect-square max-h-[88px] rounded-full items-center justify-center ${
                  key && key !== "del" ? "border border-outline-variant/30 bg-white/5 active:opacity-70" : ""
                }`}
              >
                {key === "del" ? (
                  <Icon name="backspace" color={colors.outline} size={30} />
                ) : key ? (
                  <Text className="text-primary text-3xl font-bold">{key}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}
