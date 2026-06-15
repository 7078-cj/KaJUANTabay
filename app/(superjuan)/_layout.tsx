import { Tabs } from "expo-router";
import { TabBarIcon } from "@/components/layout/TabBarIcon";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTabBarStyle } from "@/hooks/useTabBarStyle";
import { colors } from "@/constants/theme";

export default function SuperJuanLayout() {
  const tabBarStyle = useTabBarStyle({ baseHeight: 68 });
  const { t } = useLanguage();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle,
        tabBarLabelStyle: { fontSize: 11, fontWeight: "700", letterSpacing: 0.5, marginTop: -2 },
        tabBarActiveTintColor: colors.brandOrange,
        tabBarInactiveTintColor: colors.onSurfaceVariant,
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: t("tabs.gotoJuan"),
          tabBarIcon: ({ color, focused }) => <TabBarIcon name="navigation" color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="gasolina"
        options={{
          title: t("tabs.gasolina"),
          tabBarIcon: ({ color, focused }) => <TabBarIcon name="local-gas-station" color={color} focused={focused} />,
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
        name="id"
        options={{
          title: t("tabs.idCard"),
          tabBarIcon: ({ color, focused }) => <TabBarIcon name="badge" color={color} focused={focused} />,
        }}
      />
    </Tabs>
  );
}
