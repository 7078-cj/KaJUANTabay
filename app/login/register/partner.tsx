import { useState } from "react";
import { Alert, Pressable, Text } from "react-native";
import { Href, router } from "expo-router";
import { AppHeader } from "@/components/layout/AppHeader";
import { AuthScreenShell } from "@/components/layout/AuthScreenShell";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { registerOperator } from "@/lib/auth";

export default function RegisterPartnerScreen() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = () => {
    if (!name.trim() || !company.trim() || !email.includes("@")) {
      Alert.alert("Invalid form", "Enter contact name, company, and valid business email.");
      return;
    }
    if (password.length < 6 || password !== confirmPassword) {
      Alert.alert("Invalid password", "Password must be at least 6 characters and match confirmation.");
      return;
    }

    try {
      registerOperator({ name, company, email, password });
      Alert.alert(
        "Partner account created",
        "Use demo 2FA code 123456 when signing in.",
        [{ text: "Continue", onPress: () => router.replace("/(operator)/fleet" as Href) }],
      );
    } catch (error) {
      Alert.alert("Registration failed", error instanceof Error ? error.message : "Please try again.");
    }
  };

  return (
    <AuthScreenShell scroll fill keyboardAvoiding>
      <AppHeader title="Partner Registration" subtitle="Transport Operators" showBack onBack={() => router.back()} />
      <ScreenContent className="flex-1 py-6 pb-8 w-full">
        <Text className="text-white text-4xl font-black mb-2">Register Company</Text>
        <Text className="text-on-surface-variant text-lg mb-8">Set up your Fleet Central access</Text>
        <Input label="Contact Name" placeholder="Operations Manager" value={name} onChangeText={setName} />
        <Input label="Company Name" placeholder="Genesis Transport" value={company} onChangeText={setCompany} />
        <Input label="Business Email" placeholder="ops@company.ph" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        <PasswordInput label="Password" placeholder="••••••••" value={password} onChangeText={setPassword} />
        <PasswordInput label="Confirm Password" placeholder="••••••••" value={confirmPassword} onChangeText={setConfirmPassword} />
        <Button title="Create Partner Account" onPress={handleRegister} className="w-full mt-4" />
        <Pressable onPress={() => router.back()} className="mt-8 w-full py-3">
          <Text className="text-on-surface-variant text-center text-base">
            Already registered? <Text className="text-primary font-bold">Sign in</Text>
          </Text>
        </Pressable>
      </ScreenContent>
    </AuthScreenShell>
  );
}
