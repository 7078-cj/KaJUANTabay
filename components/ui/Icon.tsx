import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/constants/theme";

type IconProps = {
  name: keyof typeof MaterialIcons.glyphMap;
  size?: number;
  color?: string;
  className?: string;
};

export function Icon({ name, size = 22, color = colors.onSurface }: IconProps) {
  return <MaterialIcons name={name} size={size} color={color} />;
}
