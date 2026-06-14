import { useState } from "react";
import { Pressable, TextInput, View, type TextInputProps } from "react-native";
import { FieldLabel } from "./FieldLabel";
import { Icon } from "./Icon";
import { colors } from "@/constants/theme";

type PasswordInputProps = Omit<TextInputProps, "secureTextEntry"> & {
  label?: string;
  className?: string;
  inputClassName?: string;
  withIcon?: boolean;
};

export function PasswordInput({
  label,
  className = "",
  inputClassName = "",
  withIcon = false,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <View className={`w-full mb-6 ${className}`}>
      {label ? <FieldLabel>{label}</FieldLabel> : null}
      <View className={`w-full flex-row items-center bg-surface-container-high border border-outline-variant/30 rounded-2xl ${withIcon ? "pl-12" : ""}`}>
        <TextInput
          placeholderTextColor="#919099"
          secureTextEntry={!visible}
          className={`flex-1 min-h-[58px] px-5 py-4 text-on-surface text-lg ${inputClassName}`}
          {...props}
        />
        <Pressable onPress={() => setVisible((v) => !v)} className="px-5 py-4" hitSlop={8}>
          <Icon name={visible ? "visibility" : "visibility-off"} color={colors.onSurfaceVariant} size={24} />
        </Pressable>
      </View>
    </View>
  );
}
