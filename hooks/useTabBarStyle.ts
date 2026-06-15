import { useMemo } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "@/constants/theme";

type TabBarOptions = {
  baseHeight?: number;
  backgroundColor?: string;
  borderTopColor?: string;
  activeTintColor?: string;
};

export function useTabBarStyle({
  baseHeight = 74,
  backgroundColor = colors.surfaceContainerLow,
  borderTopColor = "rgba(255,255,255,0.05)",
}: TabBarOptions = {}) {
  const insets = useSafeAreaInsets();

  return useMemo(
    () => ({
      backgroundColor,
      borderTopColor,
      height: baseHeight + insets.bottom,
      paddingBottom: Math.max(insets.bottom, 8),
      paddingTop: 8,
    }),
    [backgroundColor, baseHeight, borderTopColor, insets.bottom],
  );
}
