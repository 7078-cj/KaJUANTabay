import { Tabs } from "expo-router";
import { TabBarIcon } from "@/components/layout/TabBarIcon";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTabBarStyle } from "@/hooks/useTabBarStyle";
import { colors } from "@/constants/theme";

export default function OperatorLayout() {
  const tabBarStyle = useTabBarStyle({
    baseHeight: 64,
    backgroundColor: colors.surfaceContainer,
    borderTopColor: colors.outlineVariant,
  });
  const { t } = useLanguage();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle,
        tabBarLabelStyle: { fontSize: 10, fontWeight: "800", letterSpacing: 0.5, marginTop: -2 },
        tabBarActiveTintColor: colors.brandOrange,
        tabBarInactiveTintColor: colors.onSurfaceVariant,
      }}
    >
      <Tabs.Screen
        name="fleet"
        options={{
          title: t("tabs.monitor"),
          tabBarIcon: ({ color, focused }) => <TabBarIcon name="bar-chart" color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="roster"
        options={{
          title: t("tabs.roster"),
          tabBarIcon: ({ color, focused }) => <TabBarIcon name="groups" color={color} focused={focused} />,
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
        name="compliance"
        options={{
          title: t("tabs.compliance"),
          tabBarIcon: ({ color, focused }) => <TabBarIcon name="fact-check" color={color} focused={focused} />,
        }}
      />
    </Tabs>
  );
}
