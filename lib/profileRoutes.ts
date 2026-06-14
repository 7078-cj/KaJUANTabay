import type { Href } from "expo-router";

import type { UserRole } from "@/lib/auth";

export function getProfileRoute(role: UserRole | undefined): Href {
  switch (role) {
    case "superjuan":
      return "/(superjuan)/id" as Href;
    case "operator":
      return "/(operator)/wallet" as Href;
    case "commuter":
    default:
      return "/(commuter)/account" as Href;
  }
}
