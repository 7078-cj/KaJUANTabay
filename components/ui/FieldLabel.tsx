import { Text, type TextProps } from "react-native";

type FieldLabelProps = TextProps & {
  children: React.ReactNode;
  className?: string;
};

export function FieldLabel({ children, className = "", ...props }: FieldLabelProps) {
  return (
    <Text className={`text-white/60 text-sm font-bold uppercase tracking-widest mb-3 ${className}`} {...props}>
      {children}
    </Text>
  );
}
