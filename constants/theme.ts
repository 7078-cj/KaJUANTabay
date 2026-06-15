export const colors = {
  surface: "#121414",
  surfaceContainer: "#1e2020",
  surfaceContainerHigh: "#282a2b",
  surfaceContainerHighest: "#333535",
  surfaceContainerLow: "#1a1c1c",
  onSurface: "#e2e2e2",
  onSurfaceVariant: "#c7c5cf",
  primary: "#c1c3f2",
  onPrimary: "#2a2d53",
  secondary: "#ffb5a0",
  secondaryContainer: "#c13501",
  tertiary: "#fcbc16",
  brandNavy: "#15183d",
  brandVermilion: "#f95c2c",
  brandOrange: "#f95c2c",
  brandSunYellow: "#ffbe1a",
  brandGold: "#ffbe1a",
  brandGreen: "#4caf50",
  brandRed: "#d32f2f",
  outline: "#919099",
  outlineVariant: "#46464e",
  midnightAuraTop: "#26224f",
  midnightAuraMid: "#181538",
  midnightAuraBottom: "#0b0e22",
} as const;

/** Midnight Aura — deep navy to purplish-navy gradient for auth screens */
export const MIDNIGHT_AURA_GRADIENT = [
  colors.midnightAuraTop,
  colors.midnightAuraMid,
  colors.midnightAuraBottom,
] as const;
