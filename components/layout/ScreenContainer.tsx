import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
  type ScrollViewProps,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

type Edge = "top" | "bottom" | "left" | "right";

export type ScreenContainerProps = {
  children: React.ReactNode;
  scroll?: boolean;
  keyboardAvoiding?: boolean;
  edges?: Edge[];
  className?: string;
  contentClassName?: string;
  bottomPadding?: number;
  includeBottomInset?: boolean;
  fill?: boolean;
} & Pick<ScrollViewProps, "showsVerticalScrollIndicator">;

export function ScreenContainer({
  children,
  scroll = true,
  keyboardAvoiding = false,
  edges = [],
  className = "",
  contentClassName = "",
  bottomPadding,
  showsVerticalScrollIndicator = false,
  includeBottomInset = false,
  fill = false,
}: ScreenContainerProps) {
  const insets = useSafeAreaInsets();
  const resolvedBottom = bottomPadding ?? (includeBottomInset ? Math.max(insets.bottom, 16) : 16);

  const body = scroll ? (
    <ScrollView
      className={`flex-1 w-full ${contentClassName}`}
      style={{ width: "100%" }}
      contentContainerStyle={{
        flexGrow: 1,
        width: "100%",
        paddingBottom: resolvedBottom,
        ...(fill ? { justifyContent: "space-between" as const } : {}),
      }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
    >
      {children}
    </ScrollView>
  ) : (
    <View
      className={`flex-1 w-full ${contentClassName}`}
      style={{ width: "100%", paddingBottom: edges.includes("bottom") ? insets.bottom : 0 }}
    >
      {children}
    </View>
  );

  const content = keyboardAvoiding ? (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 w-full"
      style={{ width: "100%" }}
      keyboardVerticalOffset={Platform.OS === "ios" ? insets.top : 0}
    >
      {body}
    </KeyboardAvoidingView>
  ) : (
    body
  );

  return (
    <SafeAreaView edges={edges} className={`flex-1 w-full bg-surface ${className}`} style={{ width: "100%" }}>
      {content}
    </SafeAreaView>
  );
}
