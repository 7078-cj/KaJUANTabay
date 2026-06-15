import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { Href, router } from "expo-router";
import { AuthScreenBody } from "@/components/layout/AuthScreenBody";
import { AuthScreenShell } from "@/components/layout/AuthScreenShell";
import { BrandHeader } from "@/components/layout/BrandHeader";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { Button } from "@/components/ui/Button";
import { FieldLabel } from "@/components/ui/FieldLabel";
import { Icon } from "@/components/ui/Icon";
import { authenticateCommuter } from "@/lib/auth";
import { colors } from "@/constants/theme";
import { useLanguage } from "@/contexts/LanguageContext";

const inputClass =
  "w-full min-h-[56px] bg-white/[0.06] border border-white/10 rounded-2xl px-5 py-4 text-base text-white";

export default function CommuterLoginScreen() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    const user = authenticateCommuter(email, password);
    if (!user) {
      Alert.alert("Invalid credentials", "Email/mobile or password is incorrect.");
      return;
    }
    router.replace("/(commuter)/radar" as Href);
  };

  return (
    <AuthScreenShell scroll fill keyboardAvoiding bottomPadding={0}>
      <BrandHeader showBack onBack={() => router.back()} />
      <ScreenContent className="flex-1 flex-grow">
        <AuthScreenBody
          footer={
            <Pressable onPress={() => router.push("/login/register/commuter" as Href)} className="w-full items-center py-2">
              <Text className="text-white/50 text-sm">
                {t("auth.commuter.newJourney")}{" "}
                <Text className="text-brand-orange font-bold">{t("auth.commuter.createAccount")}</Text>
              </Text>
            </Pressable>
          }
        >
          <View className="w-full">
            <Text className="text-white text-[32px] font-extrabold tracking-tight leading-tight">
              {t("auth.commuter.welcome")}{" "}
              <Text className="text-brand-orange">{t("auth.commuter.name")}</Text>!
            </Text>
            <View className="w-12 h-1 bg-brand-orange rounded-full mt-4" />
          </View>

          <View className="w-full gap-5">
            <View className="w-full">
              <FieldLabel>{t("auth.commuter.emailLabel")}</FieldLabel>
              <TextInput
                placeholder={t("auth.commuter.emailPlaceholder")}
                placeholderTextColor={colors.outline}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                className={inputClass}
              />
            </View>

            <View className="w-full">
              <View className="flex-row justify-between items-center mb-3">
                <FieldLabel className="mb-0">{t("auth.commuter.passwordLabel")}</FieldLabel>
                <Pressable hitSlop={8}>
                  <Text className="text-brand-orange text-[11px] font-bold uppercase tracking-wider">
                    {t("auth.commuter.forgot")}
                  </Text>
                </Pressable>
              </View>
              <View className="w-full flex-row items-center bg-white/[0.06] border border-white/10 rounded-2xl">
                <TextInput
                  placeholder="••••••••"
                  placeholderTextColor={colors.outline}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  className="flex-1 min-h-[56px] px-5 py-4 text-base text-white"
                />
                <Pressable onPress={() => setShowPassword(!showPassword)} className="px-5">
                  <Icon name={showPassword ? "visibility" : "visibility-off"} color={colors.onSurfaceVariant} size={22} />
                </Pressable>
              </View>
            </View>

            <Button title={t("auth.commuter.logIn")} variant="secondary" onPress={handleLogin} className="w-full" />

            <View className="w-full flex-row items-center gap-3">
              <View className="h-px flex-1 bg-white/10" />
              <Text className="text-white/35 text-[10px] font-bold uppercase tracking-[0.2em]">
                {t("auth.commuter.orContinue")}
              </Text>
              <View className="h-px flex-1 bg-white/10" />
            </View>

            <Button title={t("auth.commuter.google")} variant="google" className="w-full" />
          </View>
        </AuthScreenBody>
      </ScreenContent>
    </AuthScreenShell>
  );
}
