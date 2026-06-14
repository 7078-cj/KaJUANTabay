import { useState } from "react";
import { Alert } from "react-native";
import { Href, router } from "expo-router";
import { AppHeader } from "@/components/layout/AppHeader";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { Button } from "@/components/ui/Button";
import { FieldLabel } from "@/components/ui/FieldLabel";
import { Input } from "@/components/ui/Input";
import { PinKeypad } from "@/components/ui/PinKeypad";
import { registerSuperJuan } from "@/lib/auth";

export default function RegisterSuperJuanScreen() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [plate, setPlate] = useState("");
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [step, setStep] = useState<"details" | "pin" | "confirm">("details");

  const handleRegister = () => {
    if (!name.trim() || !company.trim() || plate.length < 5) {
      Alert.alert("Invalid form", "Enter your name, company, and plate number.");
      return;
    }
    if (pin.length < 6) {
      Alert.alert("Invalid PIN", "Create a 6-digit secure PIN.");
      setStep("pin");
      return;
    }
    if (pin !== confirmPin) {
      Alert.alert("PIN mismatch", "PIN confirmation does not match.");
      setConfirmPin("");
      setStep("confirm");
      return;
    }

    try {
      const user = registerSuperJuan({ name, company, plate, pin });
      Alert.alert(
        "SuperJuan account created",
        `Your ID: ${user.driverId}\nSave this ID to sign in.`,
        [{ text: "Continue", onPress: () => router.replace("/(superjuan)/dashboard" as Href) }],
      );
    } catch (error) {
      Alert.alert("Registration failed", error instanceof Error ? error.message : "Please try again.");
    }
  };

  return (
    <ScreenContainer scroll fill keyboardAvoiding>
      <AppHeader title="SuperJuan Registration" subtitle="Drivers & Conductors" showBack onBack={() => router.back()} />
      <ScreenContent className="flex-1 py-6 pb-8 w-full">
        {step === "details" ? (
          <>
            <Input label="Full Name" placeholder="Juan Dela Cruz" value={name} onChangeText={setName} />
            <Input label="Transport Company" placeholder="Genesis Transport" value={company} onChangeText={setCompany} />
            <Input label="Plate Number" placeholder="PVA-102" value={plate} onChangeText={setPlate} autoCapitalize="characters" />
            <Button title="Set Secure PIN" onPress={() => setStep("pin")} className="w-full mt-4" />
          </>
        ) : step === "pin" ? (
          <>
            <FieldLabel>Create 6-digit PIN</FieldLabel>
            <PinKeypad pin={pin} onChange={setPin} />
            <Button title="Confirm PIN" onPress={() => pin.length === 6 ? setStep("confirm") : Alert.alert("Invalid PIN", "Enter a 6-digit PIN.")} className="w-full mt-8" />
          </>
        ) : (
          <>
            <FieldLabel>Confirm PIN</FieldLabel>
            <PinKeypad pin={confirmPin} onChange={setConfirmPin} />
            <Button title="Create SuperJuan Account" onPress={handleRegister} className="w-full mt-8" />
          </>
        )}
      </ScreenContent>
    </ScreenContainer>
  );
}
