import { useRef, useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { Href, router } from "expo-router";
import { AuthScreenBody } from "@/components/layout/AuthScreenBody";
import { AuthScreenShell } from "@/components/layout/AuthScreenShell";
import { BrandHeader } from "@/components/layout/BrandHeader";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { Button } from "@/components/ui/Button";
import { FieldLabel } from "@/components/ui/FieldLabel";
import { Icon } from "@/components/ui/Icon";
import { authenticateOperator } from "@/lib/auth";
import { colors } from "@/constants/theme";
import { useLanguage } from "@/contexts/LanguageContext";

const inputClass =
  "w-full min-h-[56px] pl-12 pr-5 py-4 border border-white/10 rounded-2xl bg-white/[0.06] text-base text-white";

export default function PartnerLoginScreen() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const refs = useRef<(TextInput | null)[]>([]);

  const updateCode = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...code];
    next[index] = digit;
    setCode(next);
    if (digit && index < 5) refs.current[index + 1]?.focus();
  };

  const handleLogin = () => {
    const user = authenticateOperator(email, password, code.join(""));
    if (!user) {
      Alert.alert("Invalid credentials", "Email, password, or 2FA code is incorrect.");
      return;
    }
    router.replace("/(operator)/fleet" as Href);
  };

  return (
    <AuthScreenShell scroll fill keyboardAvoiding bottomPadding={0}>
      <BrandHeader showBack onBack={() => router.back()} />
      <ScreenContent className="flex-1 flex-grow">
        <AuthScreenBody
          footer={
            <View className="w-full flex-row justify-between py-2">
              <Text className="text-white/45 text-sm">{t("auth.partner.forgotPassword")}</Text>
              <Text className="text-white/45 text-sm">{t("auth.partner.technicalSupport")}</Text>
            </View>
          }
        >
          <View className="w-full border-l-[3px] border-brand-gold pl-5">
            <Text className="text-white font-extrabold text-[26px] uppercase tracking-tight">{t("auth.partner.brand")}</Text>
            <Text className="text-brand-gold font-bold text-xl tracking-[0.12em] uppercase mt-1">{t("auth.partner.title")}</Text>
            <Text className="text-white/45 text-[11px] font-bold uppercase tracking-[0.2em] mt-4 border-t border-white/10 pt-4">
              {t("auth.partner.subtitle")}
            </Text>
          </View>

          <View className="w-full gap-5">
            <View className="w-full">
              <FieldLabel>{t("auth.partner.emailLabel")}</FieldLabel>
              <View className="w-full relative">
                <View className="absolute left-4 top-[17px] z-10">
                  <Icon name="alternate-email" color={colors.onSurfaceVariant} size={20} />
                </View>
                <TextInput
                  placeholder={t("auth.partner.emailPlaceholder")}
                  placeholderTextColor="rgba(255,255,255,0.25)"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  className={inputClass}
                />
              </View>
            </View>

            <View className="w-full">
              <FieldLabel>{t("auth.partner.passwordLabel")}</FieldLabel>
              <View className="w-full relative">
                <View className="absolute left-4 top-[17px] z-10">
                  <Icon name="lock" color={colors.onSurfaceVariant} size={20} />
                </View>
                <TextInput
                  placeholder="••••••••"
                  placeholderTextColor="rgba(255,255,255,0.25)"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  className={`${inputClass} pr-14`}
                />
                <Pressable
                  onPress={() => setShowPassword((v) => !v)}
                  className="absolute right-4 top-[17px] z-10"
                  hitSlop={8}
                >
                  <Icon name={showPassword ? "visibility" : "visibility-off"} color={colors.onSurfaceVariant} size={22} />
                </Pressable>
              </View>
            </View>

            <View className="w-full">
              <FieldLabel>{t("auth.partner.codeLabel")}</FieldLabel>
              <View className="w-full flex-row gap-2 mb-3">
                {code.map((digit, index) => (
                  <TextInput
                    key={index}
                    ref={(el) => { refs.current[index] = el; }}
                    value={digit}
                    onChangeText={(v) => updateCode(index, v)}
                    onKeyPress={({ nativeEvent }) => {
                      if (nativeEvent.key === "Backspace" && !digit && index > 0) refs.current[index - 1]?.focus();
                    }}
                    keyboardType="number-pad"
                    maxLength={1}
                    className="flex-1 h-14 border border-white/10 rounded-xl bg-white/[0.06] text-center text-xl text-white"
                  />
                ))}
              </View>
              <View className="w-full flex-row justify-between items-center gap-2">
                <View className="flex-row items-center gap-2 flex-1">
                  <Icon name="smartphone" color={colors.onSurfaceVariant} size={18} />
                  <Text className="text-white/45 text-xs shrink">{t("auth.partner.authAppHint")}</Text>
                </View>
                <Pressable className="border border-brand-gold/40 px-3 py-2 rounded-xl shrink-0">
                  <Text className="text-brand-gold text-[11px] font-bold uppercase tracking-wider">
                    {t("auth.partner.sendCode")}
                  </Text>
                </Pressable>
              </View>
            </View>

            <Button
              title={t("auth.partner.accessDashboard")}
              variant="gold"
              icon="arrow-forward"
              onPress={handleLogin}
              className="w-full"
            />
          </View>
        </AuthScreenBody>
      </ScreenContent>
    </AuthScreenShell>
  );
}
