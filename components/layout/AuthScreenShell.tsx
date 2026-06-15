import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MIDNIGHT_AURA_GRADIENT } from "@/constants/theme";
import { ScreenContainer, type ScreenContainerProps } from "./ScreenContainer";

type AuthScreenShellProps = ScreenContainerProps & {
  children: React.ReactNode;
};

export function AuthScreenShell({ children, className = "", ...props }: AuthScreenShellProps) {
  return (
    <View className="flex-1 w-full">
      <LinearGradient
        colors={[...MIDNIGHT_AURA_GRADIENT]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />
      <ScreenContainer {...props} className={`bg-transparent ${className}`}>
        {children}
      </ScreenContainer>
    </View>
  );
}
