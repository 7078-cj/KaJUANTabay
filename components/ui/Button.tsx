import { Pressable, Text, type PressableProps } from "react-native";
import { Icon } from "./Icon";
import { colors } from "@/constants/theme";

type ButtonProps = PressableProps & {
  title: string;
  variant?: "primary" | "secondary" | "orange" | "yellow" | "gold" | "lavender" | "outline" | "ghost" | "google";
  icon?: keyof typeof import("@expo/vector-icons").MaterialIcons.glyphMap;
  className?: string;
};

const variants = {
  primary: "bg-white",
  secondary: "bg-secondary-container",
  orange: "bg-secondary-container",
  yellow: "bg-brand-gold",
  gold: "bg-brand-gold",
  lavender: "bg-primary",
  outline: "border border-outline-variant/40 bg-transparent",
  ghost: "bg-white/5 border border-white/10",
  google: "bg-white/5 border border-white/10",
};

const textVariants = {
  primary: "text-brand-navy",
  secondary: "text-white",
  orange: "text-white",
  yellow: "text-brand-navy",
  gold: "text-brand-navy",
  lavender: "text-on-primary",
  outline: "text-on-surface",
  ghost: "text-on-surface",
  google: "text-on-surface",
};

export function Button({
  title,
  variant = "primary",
  icon,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const iconColor =
    variant === "primary" || variant === "yellow" || variant === "gold"
      ? colors.brandNavy
      : variant === "lavender"
        ? colors.onPrimary
        : "#fff";

  return (
    <Pressable
      className={`min-h-[60px] rounded-2xl py-5 px-6 flex-row items-center justify-center gap-3 active:opacity-80 ${variants[variant]} ${disabled ? "opacity-50" : ""} ${className}`}
      disabled={disabled}
      {...props}
    >
      {icon ? <Icon name={icon} color={iconColor} size={24} /> : null}
      <Text className={`font-black text-lg tracking-wider uppercase ${textVariants[variant]}`}>{title}</Text>
    </Pressable>
  );
}
