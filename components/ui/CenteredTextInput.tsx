import { useState } from "react";
import { Text, TextInput, View, type TextInputProps } from "react-native";

type CenteredTextInputProps = Omit<TextInputProps, "textAlign" | "placeholder"> & {
  placeholder?: string;
  containerClassName?: string;
  minHeight?: number;
};

export function CenteredTextInput({
  value = "",
  placeholder,
  placeholderTextColor,
  containerClassName = "",
  className = "",
  style,
  minHeight = 56,
  onFocus,
  onBlur,
  ...props
}: CenteredTextInputProps) {
  const [containerWidth, setContainerWidth] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);
  const [focused, setFocused] = useState(false);

  const text = String(value ?? "");
  const sidePad =
    containerWidth > 0 ? Math.max(16, (containerWidth - (text.length > 0 ? contentWidth : 0)) / 2) : 20;

  return (
    <View
      className={`relative w-full overflow-hidden ${containerClassName}`}
      onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
    >
      <Text
        pointerEvents="none"
        className="absolute opacity-0 text-base uppercase tracking-widest"
        onLayout={(e) => setContentWidth(e.nativeEvent.layout.width)}
      >
        {text || " "}
      </Text>

      {!text && !focused && placeholder ? (
        <Text
          pointerEvents="none"
          className="absolute left-0 right-0 text-base text-center uppercase tracking-widest"
          style={{ lineHeight: minHeight, color: placeholderTextColor }}
        >
          {placeholder}
        </Text>
      ) : null}

      <TextInput
        {...props}
        value={text}
        placeholder=""
        textAlign="left"
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        className={className}
        style={[{ paddingLeft: sidePad, paddingRight: sidePad, minHeight }, style]}
      />
    </View>
  );
}
