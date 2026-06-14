import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NotificationsModal } from "@/components/modals/NotificationsModal";
import { ProfileMenuModal } from "@/components/modals/ProfileMenuModal";
import { Icon } from "@/components/ui/Icon";
import { useNotifications } from "@/hooks/useNotifications";
import { BRAND } from "@/constants/branding";
import { colors } from "@/constants/theme";

const LOGO_SIZE = 44;
const AVATAR_SIZE = 44;

export function TabHeader() {
  const insets = useSafeAreaInsets();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  return (
    <>
      <View
        className="w-full border-b border-white/5 px-6 pb-5 flex-row items-center justify-between"
        style={{ backgroundColor: "rgba(34, 37, 75, 0.7)", paddingTop: insets.top + 12 }}
      >
        <View className="flex-row items-center gap-3">
          <Image source={BRAND.logo} style={{ width: LOGO_SIZE, height: LOGO_SIZE, borderRadius: LOGO_SIZE / 2 }} contentFit="cover" />
          <Text className="text-white text-2xl font-extrabold">
            KaJUAN<Text className="text-secondary-container">Tabay</Text>
          </Text>
        </View>
        <View className="flex-row items-center gap-2">
          <Pressable
            onPress={() => setNotificationsOpen(true)}
            className="p-3 rounded-full relative"
          >
            <Icon name="notifications-none" color={colors.onSurfaceVariant} size={28} />
            {unreadCount > 0 ? (
              <View className="absolute top-2 right-2 min-w-[18px] h-[18px] rounded-full bg-brand-orange items-center justify-center px-1">
                <Text className="text-white text-[10px] font-black">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </Text>
              </View>
            ) : null}
          </Pressable>
          <Pressable
            onPress={() => setProfileOpen(true)}
            className="rounded-full bg-secondary-container overflow-hidden border border-outline-variant/20"
            style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}
          >
            <Image source={{ uri: BRAND.profileUrl }} style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }} contentFit="cover" />
          </Pressable>
        </View>
      </View>

      <NotificationsModal
        visible={notificationsOpen}
        notifications={notifications}
        unreadCount={unreadCount}
        onClose={() => setNotificationsOpen(false)}
        onMarkRead={markAsRead}
        onMarkAllRead={markAllAsRead}
      />

      <ProfileMenuModal visible={profileOpen} onClose={() => setProfileOpen(false)} />
    </>
  );
}
