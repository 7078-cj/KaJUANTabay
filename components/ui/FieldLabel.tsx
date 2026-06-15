import { Text, type TextProps } from "react-native";

type FieldLabelProps = TextProps & {
  children: React.ReactNode;
  className?: string;
};

export function FieldLabel({ children, className = "", ...props }: FieldLabelProps) {
  return (
    <Text className={`text-white/50 text-xs font-bold uppercase tracking-[0.2em] mb-3.5 ${className}`} {...props}>
      {children}
    </Text>
  );
}
