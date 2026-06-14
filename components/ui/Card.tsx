import { View, type ViewProps } from "react-native";

type CardProps = ViewProps & {
  className?: string;
};

export function Card({ children, className = "", ...props }: CardProps) {
  return (
    <View
      className={`w-full bg-surface-container-high rounded-2xl border border-outline-variant/20 p-6 ${className}`}
      {...props}
    >
      {children}
    </View>
  );
}
