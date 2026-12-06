import type { PropsWithChildren } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { cardShadow, colors } from "@/theme";

type CardProps = PropsWithChildren<{ style?: StyleProp<ViewStyle> }>;

export default function Card({ children, style }: CardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    ...cardShadow,
    backgroundColor: colors.white,
    borderRadius: 14,
  },
});
