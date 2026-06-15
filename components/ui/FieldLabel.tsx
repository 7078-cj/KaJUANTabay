import { Text, type TextProps } from "react-native";

type FieldLabelProps = TextProps & {
  children: React.ReactNode;
  className?: string;
};

export function FieldLabel({ children, className = "", ...props }: FieldLabelProps) {
  return (
    <Text className={`text-white/50 text-[11px] font-bold uppercase tracking-[0.2em] mb-3 ${className}`} {...props}>
      {children}
    </Text>
  );
}
