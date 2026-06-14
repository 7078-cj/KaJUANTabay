import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { TabHeader } from "@/components/layout/TabHeader";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { Icon } from "@/components/ui/Icon";
import { LogoutButton } from "@/components/ui/LogoutButton";
import { BRAND } from "@/constants/branding";
import idData from "@/data/superjuan-id.json";
import { getCurrentUser } from "@/lib/auth";
import { colors } from "@/constants/theme";

export default function SuperJuanIdScreen() {
  const user = getCurrentUser();
  const name = user?.name ?? idData.name;
  const idNumber = user?.driverId ?? idData.idNumber;
  const plate = user?.plate ?? idData.plateNumber;
  const verified = user?.verified ?? idData.verified;

  return (
    <ScreenContainer>
      <TabHeader />
      <ScreenContent className="pt-3 pb-6 w-full">
        <View className="w-full bg-surface-container-high rounded-[28px] overflow-hidden border border-outline-variant/20 mb-5">
          <View className="bg-brand-red p-5 flex-row justify-between items-center">
            <View>
              <Text className="text-[10px] tracking-[2px] uppercase font-bold text-white/75">{idData.headerTitle}</Text>
              <Text className="text-2xl font-black text-white mt-0.5">SUPERJUAN-ID</Text>
            </View>
            <Icon name="badge" color="#fff" size={32} />
          </View>
          <View className="p-5 gap-4">
            <View className="flex-row items-center gap-4">
              <View className="w-[72px] h-[72px] rounded-xl bg-surface-container items-center justify-center border border-outline-variant/30">
                <Image source={{ uri: BRAND.driverPhotoUrl }} style={{ width: 64, height: 64, borderRadius: 10 }} contentFit="cover" />
              </View>
              <View className="flex-1">
                <Text className="text-xl font-black text-white">{name}</Text>
                {verified ? (
                  <View className="flex-row items-center gap-1.5 mt-1">
                    <Icon name="verified" color={colors.brandGreen} size={16} />
                    <Text className="text-brand-green text-xs font-black uppercase tracking-wide">Verified Driver</Text>
                  </View>
                ) : null}
              </View>
            </View>
            <View className="flex-row gap-3">
              <View className="flex-1 bg-surface-container p-3.5 rounded-xl">
                <Text className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">ID Number</Text>
                <Text className="text-sm font-black text-white mt-1">{idNumber}</Text>
              </View>
              <View className="flex-1 bg-surface-container p-3.5 rounded-xl">
                <Text className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Plate Number</Text>
                <Text className="text-sm font-black text-white mt-1">{plate}</Text>
              </View>
            </View>
            <Text className="text-on-surface-variant text-[10px] uppercase tracking-widest text-center">{idData.company}</Text>
          </View>
        </View>

        <View className="bg-surface-container-high rounded-2xl p-5 border border-outline-variant/15 mb-4">
          <Text className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-4">Performance Metrics</Text>
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-sm text-on-surface-variant">Trust Score</Text>
              <Text className="text-tertiary mt-1 text-lg tracking-wider">★★★★☆</Text>
            </View>
            <View className="items-end">
              <Text className="text-4xl font-black text-white">{idData.trustScore}</Text>
              {idData.topDriver ? (
                <View className="bg-surface-container px-3 py-1 rounded-full mt-1">
                  <Text className="text-on-surface-variant text-[10px] font-black uppercase">{idData.topDriverLabel}</Text>
                </View>
              ) : null}
            </View>
          </View>
        </View>

        <View className="flex-row gap-3 mb-4">
          {idData.quickActions.map((action) => (
            <Pressable key={action.label} className="flex-1 bg-surface-container-high rounded-2xl p-4 border border-outline-variant/15 items-center">
              <Icon name={action.icon as "shield"} color={action.color} size={24} />
              <Text className="text-white font-bold text-sm mt-2">{action.label}</Text>
            </Pressable>
          ))}
        </View>

        <LogoutButton className="mt-2" title="End Shift & Log Out" />
      </ScreenContent>
    </ScreenContainer>
  );
}
