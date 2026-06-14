import { TextInput, View, type TextInputProps } from "react-native";
import { FieldLabel } from "./FieldLabel";

type InputProps = TextInputProps & {
  label?: string;
  className?: string;
};

export function Input({ label, className = "", ...props }: InputProps) {
  return (
    <View className="w-full mb-6">
      {label ? <FieldLabel>{label}</FieldLabel> : null}
      <TextInput
        placeholderTextColor="#919099"
        className={`w-full min-h-[58px] bg-surface-container-high border border-outline-variant/30 rounded-2xl px-5 py-4 text-on-surface text-lg ${className}`}
        {...props}
      />
    </View>
  );
}
