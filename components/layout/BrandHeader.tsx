import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon } from "@/components/ui/Icon";
import { BRAND } from "@/constants/branding";
import { colors } from "@/constants/theme";

type BrandHeaderProps = {
  showBack?: boolean;
  onBack?: () => void;
};

const LOGO_SIZE = 44;
const HEADER_BODY = 68;

export function BrandHeader({ showBack, onBack }: BrandHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="w-full bg-brand-navy/70 border-b border-white/5 px-6 flex-row items-center"
      style={{ paddingTop: insets.top, height: HEADER_BODY + insets.top }}
    >
      {showBack ? (
        <Pressable onPress={onBack} className="mr-3 p-2">
          <Icon name="arrow-back" color={colors.onSurface} size={26} />
        </Pressable>
      ) : null}
      <Image source={BRAND.logo} style={{ width: LOGO_SIZE, height: LOGO_SIZE, borderRadius: LOGO_SIZE / 2 }} contentFit="cover" />
      <Text className="text-white text-2xl font-extrabold ml-3">
        KaJUAN<Text className="text-brand-vermilion">Tabay</Text>
      </Text>
    </View>
  );
}
