import type { PropsWithChildren } from "react";
import { StyleSheet, View } from "react-native";
import { colors, useScreenInsets } from "@/theme";

/** Pinned bottom area that holds the main red button of a screen. */
export default function ScreenFooter({ children }: PropsWithChildren) {
  const insets = useScreenInsets();

  return (
    <View style={[styles.footer, { paddingBottom: insets.bottom + 9 }]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: colors.white,
    paddingTop: 10,
  },
});
