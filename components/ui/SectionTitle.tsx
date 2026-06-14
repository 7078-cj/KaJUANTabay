import { Text } from "react-native";

type SectionTitleProps = {
  children: string;
  className?: string;
};

export function SectionTitle({ children, className = "" }: SectionTitleProps) {
  return (
    <Text className={`text-white/60 text-sm font-extrabold tracking-widest uppercase text-center ${className}`}>
      {children}
    </Text>
  );
}
