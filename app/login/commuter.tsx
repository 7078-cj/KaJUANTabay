import { useState } from "react";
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
import { authenticateCommuter } from "@/lib/auth";
import { colors } from "@/constants/theme";

const inputClass = "w-full min-h-[58px] bg-surface-container-low border border-outline-variant/30 rounded-2xl px-5 py-4 text-lg text-white";

export default function CommuterLoginScreen() {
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
    <ScreenContainer scroll fill keyboardAvoiding className="bg-brand-navy" bottomPadding={0}>
      <BrandHeader showBack onBack={() => router.back()} />
      <ScreenContent>
        <AuthScreenBody
          footer={
            <>
              <Pressable onPress={() => router.push("/login/register/commuter" as Href)} className="w-full items-center py-3">
                <Text className="text-white/60 text-base">
                  New to the journey? <Text className="text-tertiary font-bold">Create an account</Text>
                </Text>
              </Pressable>
              <HomeIndicator />
            </>
          }
        >
          <View className="w-full">
            <Text className="text-white text-4xl font-bold">
              Welcome, <Text className="text-tertiary">KaJuander</Text>!
            </Text>
            <View className="w-14 h-1.5 bg-secondary-container rounded-full mt-4" />
          </View>

          <View className="w-full gap-7">
            <View className="w-full">
              <FieldLabel>Email or Mobile Number</FieldLabel>
              <TextInput
                placeholder="Enter email or mobile number"
                placeholderTextColor={colors.outline}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                className={inputClass}
              />
            </View>

            <View className="w-full">
              <View className="flex-row justify-between items-center mb-3">
                <FieldLabel className="mb-0">Password</FieldLabel>
                <Pressable hitSlop={8}>
                  <Text className="text-tertiary text-sm font-bold uppercase">Forgot?</Text>
                </Pressable>
              </View>
              <View className="w-full flex-row items-center bg-surface-container-low border border-outline-variant/30 rounded-2xl">
                <TextInput
                  placeholder="••••••••"
                  placeholderTextColor={colors.outline}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  className="flex-1 min-h-[58px] px-5 py-4 text-lg text-white"
                />
                <Pressable onPress={() => setShowPassword(!showPassword)} className="px-5">
                  <Icon name={showPassword ? "visibility" : "visibility-off"} color={colors.onSurfaceVariant} size={24} />
                </Pressable>
              </View>
            </View>

            <Button title="Log In" variant="secondary" onPress={handleLogin} className="w-full" />

            <View className="w-full flex-row items-center gap-4 py-1">
              <View className="h-px flex-1 bg-white/10" />
              <Text className="text-white/40 text-xs font-bold uppercase">Or Continue With</Text>
              <View className="h-px flex-1 bg-white/10" />
            </View>

            <Button title="Continue with Google" variant="google" className="w-full" />
          </View>
        </AuthScreenBody>
      </ScreenContent>
    </ScreenContainer>
  );
}
