import { useRef, useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { Href, router } from "expo-router";
import { AuthScreenBody } from "@/components/layout/AuthScreenBody";
import { BrandHeader } from "@/components/layout/BrandHeader";
import { HomeIndicator } from "@/components/layout/HomeIndicator";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { Button } from "@/components/ui/Button";
import { FieldLabel } from "@/components/ui/FieldLabel";
import { Icon } from "@/components/ui/Icon";
import { authenticateOperator } from "@/lib/auth";
import { colors } from "@/constants/theme";

const inputClass = "w-full min-h-[58px] pl-12 pr-5 py-4 border border-white/10 rounded-2xl bg-white/5 text-lg text-white";

export default function PartnerLoginScreen() {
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
    <ScreenContainer scroll fill keyboardAvoiding className="bg-background" bottomPadding={0}>
      <BrandHeader showBack onBack={() => router.back()} />
      <ScreenContent>
        <AuthScreenBody
          footer={
            <>
              <View className="w-full border-t border-white/5 flex-row justify-between py-5">
                <Text className="text-white/50 text-sm">Forgot Password?</Text>
                <Text className="text-white/50 text-sm">Technical Support</Text>
              </View>
              <HomeIndicator />
            </>
          }
        >
          <View className="w-full border-l-[3px] border-brand-gold pl-5">
            <Text className="text-white font-extrabold text-3xl uppercase">KaJUANTabay</Text>
            <Text className="text-brand-gold font-bold text-2xl tracking-widest uppercase opacity-90 mt-1">Partner Login</Text>
            <Text className="text-white/50 text-sm font-bold uppercase tracking-widest mt-4 border-t border-white/10 pt-4">
              Access your command center
            </Text>
          </View>

          <View className="w-full gap-7">
            <View className="w-full">
              <FieldLabel>Registered Business Email</FieldLabel>
              <View className="w-full relative">
                <View className="absolute left-4 top-[18px] z-10">
                  <Icon name="alternate-email" color={colors.onSurfaceVariant} size={22} />
                </View>
                <TextInput
                  placeholder="operator@business.com"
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
              <FieldLabel>Password</FieldLabel>
              <View className="w-full relative">
                <View className="absolute left-4 top-[18px] z-10">
                  <Icon name="lock" color={colors.onSurfaceVariant} size={22} />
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
                  className="absolute right-4 top-[18px] z-10"
                  hitSlop={8}
                >
                  <Icon name={showPassword ? "visibility" : "visibility-off"} color={colors.onSurfaceVariant} size={22} />
                </Pressable>
              </View>
            </View>

            <View className="w-full">
              <FieldLabel>6-Digit 2FA Code</FieldLabel>
              <View className="w-full flex-row gap-3 mb-4">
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
                    className="flex-1 h-[68px] border border-white/10 rounded-2xl bg-white/5 text-center text-3xl text-white"
                  />
                ))}
              </View>
              <View className="w-full flex-row justify-between items-center">
                <View className="flex-row items-center gap-2">
                  <Icon name="smartphone" color={colors.onSurfaceVariant} size={20} />
                  <Text className="text-white/50 text-sm">Check your app</Text>
                </View>
                <Pressable className="border border-brand-gold/30 px-4 py-2 rounded-xl">
                  <Text className="text-brand-gold text-sm font-bold uppercase">Send Code</Text>
                </Pressable>
              </View>
            </View>

            <Button title="Access Dashboard" variant="gold" icon="arrow-forward" onPress={handleLogin} className="w-full" />
          </View>
        </AuthScreenBody>
      </ScreenContent>
    </ScreenContainer>
  );
}
