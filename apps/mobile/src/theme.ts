import { useSafeAreaInsets } from "react-native-safe-area-context";

export const colors = {
  red: "#E61C18",
  onRed: "#FFE6E4",
  ink: "#050505",
  gray: "#9A9A9C",
  chevron: "#A0A0A0",
  crimson: "#9E1B2B",
  rangeFill: "#FDD0D0",
  line: "#F0F0F0",
  white: "#FFFFFF",
  blush: "#FDEEEE",
  star: "#F5B921",
  muted: "#7A7A7C",
  border: "#EEEEEE",
} as const;

export const cardShadow = {
  elevation: 3,
  shadowColor: "#000000",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.06,
  shadowRadius: 12,
} as const;

// " · " with a little extra air on both sides, as in the design
export const DOT = " \u2002·\u2002 ";

export const fonts = {
  regular: "Outfit_400Regular",
  medium: "Outfit_500Medium",
  semibold: "Outfit_600SemiBold",
  bold: "Outfit_700Bold",
} as const;

// The design was drawn on a phone with a 47pt status bar and a 34pt home bar.
// Using these as minimums keeps every screen identical to the design.
export function useScreenInsets() {
  const insets = useSafeAreaInsets();
  return {
    top: Math.max(insets.top, 47),
    bottom: Math.max(insets.bottom, 34),
  };
}