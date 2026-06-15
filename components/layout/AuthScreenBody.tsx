import { View, type ViewProps } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type AuthScreenBodyProps = ViewProps & {
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
};

export function AuthScreenBody({ children, footer, className = "", ...props }: AuthScreenBodyProps) {
  const insets = useSafeAreaInsets();

  return (
    <View className={`flex-1 w-full ${className}`} {...props}>
      <View className="flex-1 w-full justify-center py-4">
        <View className="w-full gap-8">{children}</View>
      </View>
      {footer ? (
        <View className="w-full pt-2 shrink-0" style={{ paddingBottom: Math.max(insets.bottom, 12) }}>
          {footer}
        </View>
      ) : null}
    </View>
  );
}
