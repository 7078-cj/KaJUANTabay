import { View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/constants/theme";

type TabBarIconProps = {
  name: React.ComponentProps<typeof MaterialIcons>["name"];
  color: string;
  focused: boolean;
};

export function TabBarIcon({ name, color, focused }: TabBarIconProps) {
  return (
    <View
      className={`items-center justify-center rounded-full ${focused ? "bg-brand-orange/20 w-12 h-12" : "w-10 h-10"}`}
    >
      <MaterialIcons name={name} size={focused ? 26 : 24} color={focused ? colors.brandOrange : color} />
    </View>
  );
}
