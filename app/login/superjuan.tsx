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
import { PinKeypad } from "@/components/ui/PinKeypad";
import { authenticateSuperJuan } from "@/lib/auth";
import { colors } from "@/constants/theme";

export default function SuperJuanLoginScreen() {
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
    <ScreenContainer scroll fill keyboardAvoiding className="bg-brand-navy" bottomPadding={0}>
      <BrandHeader showBack onBack={() => router.back()} />
      <ScreenContent>
        <AuthScreenBody
          footer={
            <>
              <Button title="Go Online" variant="lavender" icon="bolt" onPress={handleLogin} className="w-full" />
              <Pressable onPress={() => router.push("/login/register/superjuan" as Href)} className="w-full items-center py-4">
                <Text className="text-white text-base">
                  Can&apos;t Login? <Text className="text-tertiary font-bold">Visit Help Center</Text>
                </Text>
              </Pressable>
              <HomeIndicator />
            </>
          }
        >
          <View className="w-full items-center">
            <Text className="text-white text-4xl font-bold text-center">
              Welcome, <Text className="text-primary">SuperJuan</Text>!
            </Text>
            <Text className="text-white/80 text-lg mt-3 text-center">Ready for the shift?</Text>
          </View>

          <View className="w-full rounded-2xl p-7 border border-white/20 bg-white/5 gap-8">
            <View className="w-full">
              <FieldLabel className="text-center text-outline">SuperJuan ID</FieldLabel>
              <TextInput
                placeholder="Enter your ID"
                placeholderTextColor={colors.outline}
                value={driverId}
                onChangeText={(v) => setDriverId(v.toUpperCase())}
                autoCapitalize="characters"
                className="w-full min-h-[60px] bg-surface-container-lowest border border-outline-variant/30 rounded-2xl px-5 text-lg text-on-surface text-center uppercase"
              />
            </View>
            <View className="w-full">
              <FieldLabel className="text-center text-outline">6-Digit Secure PIN</FieldLabel>
              <PinKeypad pin={pin} onChange={setPin} />
            </View>
          </View>
        </AuthScreenBody>
      </ScreenContent>
    </ScreenContainer>
  );
}
