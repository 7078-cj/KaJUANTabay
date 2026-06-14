import { Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useLanguage } from "@/contexts/LanguageContext";

type LogoProps = {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  centered?: boolean;
};

const sizes = {
  sm: { outer: 40, inner: 30, letter: "text-lg", name: "text-base", badge: 12 },
  md: { outer: 104, inner: 72, letter: "text-4xl", name: "text-2xl", badge: 26 },
  lg: { outer: 132, inner: 92, letter: "text-[44px]", name: "text-[40px]", badge: 30 },
};

export function Logo({ size = "md", showTagline = false, centered = true }: LogoProps) {
  const s = sizes[size];
  const { t } = useLanguage();

  const mark = (
    <View
      className="rounded-3xl bg-surface-container-high items-center justify-center shadow-lg"
      style={{ width: s.outer, height: s.outer }}
    >
      <LinearGradient
        colors={["#f95c2c", "#ffbe1a"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          width: s.inner,
          height: s.inner,
          borderRadius: s.inner / 2,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text className={`text-brand-navy font-extrabold ${s.letter}`}>K</Text>
      </LinearGradient>
      <View
        className="absolute bg-brand-sun-yellow rounded-full border-2 border-brand-navy"
        style={{ width: s.badge, height: s.badge, top: -4, right: -4 }}
      />
    </View>
  );

  const wordmark = (
    <View className="flex-row items-baseline">
      <Text className={`text-white font-extrabold ${s.name}`}>KaJUAN</Text>
      <Text className={`text-brand-vermilion font-extrabold ${s.name}`}>Tabay</Text>
    </View>
  );

  if (!centered) {
    return (
      <View className="flex-row items-center gap-3">
        {mark}
        {wordmark}
      </View>
    );
  }

  return (
    <View className="items-center">
      {mark}
      <View className="mt-5">{wordmark}</View>
      {showTagline ? (
        <>
          <Text className="text-white text-sm font-bold tracking-[3px] uppercase opacity-80 mt-3">
            {t("splash.tagline")}
          </Text>
          <View className="w-10 h-1 bg-brand-sun-yellow/40 rounded-full mt-3" />
        </>
      ) : null}
    </View>
  );
}
