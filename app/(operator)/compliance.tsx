import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { TabHeader } from "@/components/layout/TabHeader";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { Icon } from "@/components/ui/Icon";
import complianceData from "@/data/compliance.json";
import { colors } from "@/constants/theme";

const statusStyles: Record<string, { color: string; bg: string; label: string }> = {
  compliant: { color: colors.brandGreen, bg: "bg-brand-green/15", label: "Compliant" },
  review: { color: colors.brandOrange, bg: "bg-brand-orange/15", label: "Review" },
  overdue: { color: colors.brandRed, bg: "bg-brand-red/15", label: "Overdue" },
};

export default function ComplianceScreen() {
  const [selectedItem, setSelectedItem] = useState<(typeof complianceData.items)[0] | null>(null);

  return (
    <ScreenContainer>
      <TabHeader />
      <ScreenContent className="pt-3 pb-6 w-full">
        <View className="flex-row flex-wrap gap-2 mb-5">
          <View className="rounded-2xl p-4 min-w-[47%] flex-1 bg-surface-container-high border border-outline-variant/15">
            <Text className="text-on-surface-variant text-xs font-extrabold uppercase">Overall Score</Text>
            <Text className="text-primary text-4xl font-black mt-2">{complianceData.score}%</Text>
          </View>
          <View className="rounded-2xl p-4 min-w-[47%] flex-1 bg-surface-container-high border border-outline-variant/15">
            <Text className="text-on-surface-variant text-xs font-extrabold uppercase">Open Issues</Text>
            <Text className="text-brand-orange text-4xl font-black mt-2">{String(complianceData.openIssues).padStart(2, "0")}</Text>
          </View>
          <View className="rounded-2xl p-4 min-w-[47%] flex-1 bg-surface-container-high border border-outline-variant/15">
            <Text className="text-on-surface-variant text-xs font-extrabold uppercase">Overdue</Text>
            <Text className="text-brand-red text-4xl font-black mt-2">{String(complianceData.overdueTasks).padStart(2, "0")}</Text>
          </View>
          <View className="rounded-2xl p-4 min-w-[47%] flex-1 bg-surface-container-high border border-outline-variant/15">
            <Text className="text-on-surface-variant text-xs font-extrabold uppercase">Next Audit</Text>
            <View className="flex-row items-baseline mt-2">
              <Text className="text-white text-4xl font-black">{complianceData.nextAudit}</Text>
              <Text className="text-on-surface-variant text-sm font-bold ml-1">DAYS</Text>
            </View>
          </View>
        </View>

        <Text className="text-brand-orange text-xs font-extrabold uppercase tracking-widest mb-3">Philippine Compliance</Text>
        {complianceData.items.map((item) => {
          const style = statusStyles[item.status];
          return (
            <Pressable
              key={item.id}
              onPress={() => setSelectedItem(item)}
              className="bg-surface-container-high rounded-xl p-4 mb-2 border border-outline-variant/15 flex-row items-center gap-3"
            >
              <Icon name={item.icon as "shield"} color={colors.onSurfaceVariant} size={22} />
              <View className="flex-1">
                <Text className="text-white font-semibold">{item.title}</Text>
                <Text className="text-on-surface-variant text-xs mt-1">{item.subtitle}</Text>
              </View>
              <View className={`px-2.5 py-1 rounded-full ${style.bg}`}>
                <Text className="text-xs font-black uppercase" style={{ color: style.color }}>{style.label}</Text>
              </View>
            </Pressable>
          );
        })}

        {selectedItem ? (
          <View className="bg-brand-navy rounded-2xl p-4 mt-4 border border-primary/20">
            <Text className="text-white font-black">{selectedItem.title}</Text>
            <Text className="text-on-surface-variant mt-2">{selectedItem.subtitle}</Text>
            <Pressable onPress={() => setSelectedItem(null)} className="mt-3">
              <Text className="text-brand-orange font-bold">Close</Text>
            </Pressable>
          </View>
        ) : null}
      </ScreenContent>
    </ScreenContainer>
  );
}
