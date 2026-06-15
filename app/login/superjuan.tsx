import { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import { Href, router } from "expo-router";
import { AuthScreenBody } from "@/components/layout/AuthScreenBody";
import { AuthScreenShell } from "@/components/layout/AuthScreenShell";
import { BrandHeader } from "@/components/layout/BrandHeader";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { Button } from "@/components/ui/Button";
import { CenteredTextInput } from "@/components/ui/CenteredTextInput";
import { FieldLabel } from "@/components/ui/FieldLabel";
import { PinKeypad } from "@/components/ui/PinKeypad";
import { authenticateSuperJuan } from "@/lib/auth";
import { sanitizeSuperJuanId } from "@/lib/superjuanId";
import { colors } from "@/constants/theme";
import { useLanguage } from "@/contexts/LanguageContext";

export default function SuperJuanLoginScreen() {
  const { t } = useLanguage();
  const [driverId, setDriverId] = useState("");
  const [pin, setPin] = useState("");

  const handleLogin = () => {
    const user = authenticateSuperJuan(driverId, pin);
    if (!user) {
      Alert.alert("Invalid credentials", "SuperJuan ID or PIN is incorrect.");
      return;
    }
    router.replace("/(superjuan)/dashboard" as Href);
  };

  return (
    <AuthScreenShell scroll fill keyboardAvoiding bottomPadding={0}>
      <BrandHeader showBack onBack={() => router.back()} />
      <ScreenContent className="flex-1 flex-grow">
        <AuthScreenBody
          footer={
            <>
              <Button title={t("auth.superjuan.goOnline")} variant="lavender" icon="bolt" onPress={handleLogin} className="w-full" />
              <Pressable onPress={() => router.push("/login/register/superjuan" as Href)} className="w-full items-center py-3">
                <Text className="text-white/50 text-sm">
                  {t("auth.superjuan.cantLogin")}{" "}
                  <Text className="text-brand-orange font-bold">{t("auth.superjuan.helpCenter")}</Text>
                </Text>
              </Pressable>
            </>
          }
        >
          <View className="w-full items-center pt-2">
            <Text className="text-white text-[32px] font-extrabold text-center tracking-tight">
              {t("auth.superjuan.welcome")}{" "}
              <Text className="text-primary">{t("auth.superjuan.name")}</Text>!
            </Text>
            <Text className="text-white/60 text-base mt-2 text-center">{t("auth.superjuan.subtitle")}</Text>
          </View>

          <View className="w-full rounded-2xl p-5 border border-white/10 bg-white/[0.04] gap-6">
            <View className="w-full">
              <FieldLabel className="text-center text-white/45">{t("auth.superjuan.idLabel")}</FieldLabel>
              <CenteredTextInput
                placeholder={t("auth.superjuan.idPlaceholder")}
                placeholderTextColor={colors.outline}
                value={driverId}
                onChangeText={(v) => setDriverId(sanitizeSuperJuanId(v))}
                autoCapitalize="characters"
                autoCorrect={false}
                containerClassName="bg-white/[0.06] border border-white/10 rounded-2xl"
                className="w-full text-base text-white uppercase tracking-widest"
              />
            </View>
            <View className="w-full">
              <FieldLabel className="text-center text-white/45">{t("auth.superjuan.pinLabel")}</FieldLabel>
              <PinKeypad pin={pin} onChange={setPin} />
            </View>
          </View>
        </AuthScreenBody>
      </ScreenContent>
    </AuthScreenShell>
  );
}
