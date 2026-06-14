import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon } from "@/components/ui/Icon";
import { useLanguage } from "@/contexts/LanguageContext";
import type { AppNotification } from "@/hooks/useNotifications";
import { colors } from "@/constants/theme";

type NotificationsModalProps = {
  visible: boolean;
  notifications: AppNotification[];
  unreadCount: number;
  onClose: () => void;
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
};

export function NotificationsModal({
  visible,
  notifications,
  unreadCount,
  onClose,
  onMarkRead,
  onMarkAllRead,
}: NotificationsModalProps) {
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <Pressable className="flex-1 bg-black/60" onPress={onClose}>
        <Pressable
          className="mt-auto bg-surface-container-high rounded-t-3xl border-t border-white/10"
          style={{ paddingBottom: insets.bottom + 16, maxHeight: "80%" }}
          onPress={(e) => e.stopPropagation()}
        >
          <View className="px-6 pt-5 pb-4 flex-row items-center justify-between border-b border-white/5">
            <View>
              <Text className="text-white text-xl font-black">{t("notifications.title")}</Text>
              <Text className="text-on-surface-variant text-sm mt-1">
                {unreadCount > 0
                  ? t("notifications.unread", { count: unreadCount })
                  : t("notifications.allCaughtUp")}
              </Text>
            </View>
            <View className="flex-row items-center gap-2">
              {unreadCount > 0 ? (
                <Pressable onPress={onMarkAllRead} className="px-3 py-2 rounded-xl bg-brand-orange/15">
                  <Text className="text-brand-orange text-xs font-bold">{t("notifications.markAllRead")}</Text>
                </Pressable>
              ) : null}
              <Pressable onPress={onClose} className="p-2 rounded-full bg-white/10">
                <Icon name="close" color="#fff" size={22} />
              </Pressable>
            </View>
          </View>

          <ScrollView className="px-4 pt-3" showsVerticalScrollIndicator={false}>
            {notifications.length === 0 ? (
              <View className="py-12 items-center">
                <Icon name="notifications-none" color={colors.onSurfaceVariant} size={40} />
                <Text className="text-on-surface-variant text-sm mt-3">{t("notifications.empty")}</Text>
              </View>
            ) : (
              notifications.map((item) => (
                <Pressable
                  key={item.id}
                  onPress={() => onMarkRead(item.id)}
                  className={`rounded-2xl p-4 mb-3 border ${item.read ? "bg-surface-container border-outline-variant/10" : "bg-brand-navy/40 border-brand-orange/25"}`}
                >
                  <View className="flex-row gap-3">
                    <View className={`w-10 h-10 rounded-xl items-center justify-center ${item.read ? "bg-surface-container-high" : "bg-brand-orange/20"}`}>
                      <Icon
                        name={item.icon as "directions-bus"}
                        color={item.read ? colors.onSurfaceVariant : colors.brandOrange}
                        size={20}
                      />
                    </View>
                    <View className="flex-1">
                      <View className="flex-row items-center justify-between gap-2">
                        <Text className="text-white font-bold flex-1">{item.title}</Text>
                        {!item.read ? <View className="w-2 h-2 rounded-full bg-brand-orange" /> : null}
                      </View>
                      <Text className="text-on-surface-variant text-sm mt-1 leading-5">{item.body}</Text>
                      <Text className="text-on-surface-variant text-xs mt-2">{item.time}</Text>
                    </View>
                  </View>
                </Pressable>
              ))
            )}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
