import { View, type ViewProps } from "react-native";

type ScreenContentProps = ViewProps & {
  children: React.ReactNode;
  className?: string;
  padded?: boolean;
};

export function ScreenContent({ children, className = "", padded = true, ...props }: ScreenContentProps) {
  return (
    <View className={`w-full self-stretch ${padded ? "px-4" : ""} ${className}`} {...props}>
      {children}
    </View>
  );
}
