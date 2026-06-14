import { Href, router } from "expo-router";
import { Button } from "./Button";
import { useLanguage } from "@/contexts/LanguageContext";
import { logout } from "@/lib/auth";

type LogoutButtonProps = {
  className?: string;
  title?: string;
};

export function LogoutButton({ className = "", title }: LogoutButtonProps) {
  const { t } = useLanguage();

  const handleLogout = () => {
    logout();
    router.replace("/dashboard-selection" as Href);
  };

  return (
    <Button
      title={title ?? t("common.logout")}
      variant="outline"
      icon="logout"
      onPress={handleLogout}
      className={`w-full ${className}`}
    />
  );
}
