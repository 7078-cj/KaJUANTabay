import { Tabs } from "expo-router";
import { TabBarIcon } from "@/components/layout/TabBarIcon";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTabBarStyle } from "@/hooks/useTabBarStyle";
import { colors } from "@/constants/theme";

export default function CommuterLayout() {
  const tabBarStyle = useTabBarStyle({ baseHeight: 68 });
  const { t } = useLanguage();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle,
        tabBarLabelStyle: { fontSize: 10, fontWeight: "700", letterSpacing: 0.5, marginTop: -2 },
        tabBarActiveTintColor: colors.brandOrange,
        tabBarInactiveTintColor: colors.onSurfaceVariant,
      }}
    >
      <Tabs.Screen
        name="radar"
        options={{
          title: t("tabs.radar"),
          tabBarIcon: ({ color, focused }) => <TabBarIcon name="my-location" color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="route-planner"
        options={{
          title: t("tabs.planner"),
          tabBarIcon: ({ color, focused }) => <TabBarIcon name="route" color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          title: t("tabs.wallet"),
          tabBarIcon: ({ color, focused }) => <TabBarIcon name="account-balance-wallet" color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: t("tabs.account"),
          tabBarIcon: ({ color, focused }) => <TabBarIcon name="person" color={color} focused={focused} />,
        }}
      />
    </Tabs>
  );
}
