import { View, type ViewProps } from "react-native";

type AuthScreenBodyProps = ViewProps & {
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
};

export function AuthScreenBody({ children, footer, className = "", ...props }: AuthScreenBodyProps) {
  return (
    <View className={`flex-1 w-full justify-between py-8 ${className}`} {...props}>
      <View className="w-full flex-1 justify-center gap-10">{children}</View>
      {footer ? <View className="w-full pt-6">{footer}</View> : null}
    </View>
  );
}
