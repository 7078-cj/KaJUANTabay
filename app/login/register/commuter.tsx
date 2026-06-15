import { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import { Href, router } from "expo-router";
import { AppHeader } from "@/components/layout/AppHeader";
import { AuthScreenShell } from "@/components/layout/AuthScreenShell";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { registerCommuter } from "@/lib/auth";

export default function RegisterCommuterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = () => {
    if (!name.trim() || !email.includes("@") || mobile.length < 10) {
      Alert.alert("Invalid form", "Enter your full name, valid email, and mobile number.");
      return;
    }
    if (password.length < 6 || password !== confirmPassword) {
      Alert.alert("Invalid password", "Password must be at least 6 characters and match confirmation.");
      return;
    }

    try {
      registerCommuter({ name, email, mobile, password });
      Alert.alert("Account created", "Welcome to KaJUANTabay!", [
        { text: "Continue", onPress: () => router.replace("/(commuter)/radar" as Href) },
      ]);
    } catch (error) {
      Alert.alert("Registration failed", error instanceof Error ? error.message : "Please try again.");
    }
  };

  return (
    <AuthScreenShell scroll fill keyboardAvoiding>
      <AppHeader title="Create Account" subtitle="KaJuander Registration" showBack onBack={() => router.back()} />
      <ScreenContent className="flex-1 py-6 pb-8 w-full">
        <Text className="text-white text-4xl font-black mb-2">Join KaJUANTabay</Text>
        <View className="w-20 h-1.5 bg-brand-orange rounded-full mb-8" />
        <Input label="Full Name" placeholder="Maria Santos" value={name} onChangeText={setName} />
        <Input label="Email" placeholder="you@email.com" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
        <Input label="Mobile" placeholder="09XXXXXXXXX" value={mobile} onChangeText={setMobile} keyboardType="phone-pad" />
        <PasswordInput label="Password" placeholder="••••••••" value={password} onChangeText={setPassword} />
        <PasswordInput label="Confirm Password" placeholder="••••••••" value={confirmPassword} onChangeText={setConfirmPassword} />
        <Button title="Create Account" onPress={handleRegister} className="w-full mt-4" />
        <Pressable onPress={() => router.back()} className="mt-8 w-full py-3">
          <Text className="text-on-surface-variant text-center text-base">
            Already have an account? <Text className="text-primary font-bold">Sign in</Text>
          </Text>
        </Pressable>
      </ScreenContent>
    </AuthScreenShell>
  );
}
