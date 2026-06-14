import { Modal, Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { Href, router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon } from "@/components/ui/Icon";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";
import { getCurrentUser, logout } from "@/lib/auth";
import { getProfileRoute } from "@/lib/profileRoutes";
import { BRAND } from "@/constants/branding";
import { colors } from "@/constants/theme";

type ProfileMenuModalProps = {
  visible: boolean;
  onClose: () => void;
};

export function ProfileMenuModal({ visible, onClose }: ProfileMenuModalProps) {
  const insets = useSafeAreaInsets();
  const user = getCurrentUser();
  const { t } = useLanguage();

  const handleChangeProfile = () => {
    onClose();
    router.push(getProfileRoute(user?.role));
  };

  const handleLogout = () => {
    onClose();
    logout();
    router.replace("/dashboard-selection" as Href);
  };

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <Pressable className="flex-1 bg-black/60 justify-end" onPress={onClose}>
        <Pressable
          className="bg-surface-container-high rounded-t-3xl border-t border-white/10 px-6 pt-6"
          style={{ paddingBottom: insets.bottom + 24 }}
          onPress={(e) => e.stopPropagation()}
        >
          <View className="flex-row items-center gap-4 mb-6">
            <View className="rounded-full overflow-hidden border border-outline-variant/20" style={{ width: 56, height: 56 }}>
              <Image source={{ uri: BRAND.profileUrl }} style={{ width: 56, height: 56 }} contentFit="cover" />
            </View>
            <View className="flex-1">
              <Text className="text-white text-lg font-black">{user?.name ?? "KaJuander"}</Text>
              <Text className="text-on-surface-variant text-sm mt-0.5 capitalize">
                {user?.role ?? t("common.guest")} {t("common.account")}
              </Text>
            </View>
          </View>

          <View className="mb-4">
            <Text className="text-white font-bold mb-1">{t("profile.language")}</Text>
            <Text className="text-on-surface-variant text-xs mb-3">{t("profile.languageHint")}</Text>
            <LanguageToggle compact />
          </View>

          <Pressable
            onPress={handleChangeProfile}
            className="flex-row items-center gap-4 bg-surface-container rounded-2xl p-4 mb-3 border border-outline-variant/10"
          >
            <View className="w-10 h-10 rounded-xl bg-primary/15 items-center justify-center">
              <Icon name="edit" color={colors.primary} size={22} />
            </View>
            <View className="flex-1">
              <Text className="text-white font-bold">{t("profile.changeProfile")}</Text>
              <Text className="text-on-surface-variant text-xs mt-0.5">{t("profile.changeProfileHint")}</Text>
            </View>
            <Icon name="chevron-right" color={colors.onSurfaceVariant} size={22} />
          </Pressable>

          <Pressable
            onPress={handleLogout}
            className="flex-row items-center gap-4 bg-brand-red/10 rounded-2xl p-4 border border-brand-red/25"
          >
            <View className="w-10 h-10 rounded-xl bg-brand-red/20 items-center justify-center">
              <Icon name="logout" color={colors.brandRed} size={22} />
            </View>
            <View className="flex-1">
              <Text className="text-brand-red font-bold">{t("profile.logout")}</Text>
              <Text className="text-on-surface-variant text-xs mt-0.5">{t("profile.logoutHint")}</Text>
            </View>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
