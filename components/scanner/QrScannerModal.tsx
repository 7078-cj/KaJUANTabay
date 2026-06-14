import { useEffect, useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon } from "@/components/ui/Icon";
import { colors } from "@/constants/theme";

type QrScannerModalProps = {
  visible: boolean;
  onClose: () => void;
  onScan: (data: string) => void;
  title?: string;
  hint?: string;
};

export function QrScannerModal({
  visible,
  onClose,
  onScan,
  title = "Scan Fuel QR",
  hint = "Point your camera at the station QR code",
}: QrScannerModalProps) {
  const insets = useSafeAreaInsets();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    if (visible) setScanned(false);
  }, [visible]);

  useEffect(() => {
    if (visible && !permission?.granted) {
      requestPermission();
    }
  }, [visible, permission?.granted, requestPermission]);

  const handleBarcode = ({ data }: { data: string }) => {
    if (scanned) return;
    setScanned(true);
    onScan(data);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 bg-brand-navy">
        <View
          className="px-5 pb-4 flex-row items-center justify-between border-b border-white/10"
          style={{ paddingTop: insets.top + 12 }}
        >
          <View className="flex-1">
            <Text className="text-white text-xl font-black">{title}</Text>
            <Text className="text-on-surface-variant text-sm mt-1">{hint}</Text>
          </View>
          <Pressable onPress={onClose} className="p-3 rounded-full bg-white/10">
            <Icon name="close" color="#fff" size={24} />
          </Pressable>
        </View>

        <View className="flex-1 mx-5 my-5 rounded-3xl overflow-hidden border border-white/10">
          {!permission ? (
            <View className="flex-1 items-center justify-center bg-surface-container">
              <Text className="text-on-surface-variant">Checking camera access…</Text>
            </View>
          ) : !permission.granted ? (
            <View className="flex-1 items-center justify-center bg-surface-container px-6">
              <Icon name="photo-camera" color={colors.primary} size={48} />
              <Text className="text-white font-bold text-lg mt-4 text-center">Camera permission needed</Text>
              <Text className="text-on-surface-variant text-sm mt-2 text-center leading-5">
                Allow camera access to scan fuel station QR codes.
              </Text>
              <Pressable onPress={requestPermission} className="mt-6 bg-brand-orange px-6 py-3 rounded-2xl">
                <Text className="text-white font-black">Allow Camera</Text>
              </Pressable>
            </View>
          ) : (
            <CameraView
              style={{ flex: 1 }}
              facing="back"
              barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
              onBarcodeScanned={scanned ? undefined : handleBarcode}
            />
          )}
        </View>

        <View className="px-6 items-center" style={{ paddingBottom: insets.bottom + 24 }}>
          <Text className="text-on-surface-variant text-xs text-center">
            Align the QR code within the camera frame to redeem fuel credit.
          </Text>
        </View>
      </View>
    </Modal>
  );
}
