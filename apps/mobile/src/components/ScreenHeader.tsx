import { router } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts, useScreenInsets } from "@/theme";

type ScreenHeaderProps = {
  title: string;
  /** "circle": white round back button. "plain": bare arrow (later screens). */
  variant?: "circle" | "plain";
  /** Colour of the arrow for the plain variant. */
  tone?: "ink" | "red";
  right?: ReactNode;
};

export default function ScreenHeader({
  title,
  variant = "circle",
  tone = "ink",
  right,
}: ScreenHeaderProps) {
  const insets = useScreenInsets();
  const plain = variant === "plain";

  return (
    <View style={{ paddingTop: insets.top }}>
      <View style={styles.row}>
        <Pressable
          accessibilityLabel="Go back"
          accessibilityRole="button"
          hitSlop={8}
          onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}
          style={plain ? styles.plainBack : styles.backButton}
        >
          <ChevronLeft
            color={plain && tone === "red" ? colors.red : colors.ink}
            size={plain ? 28 : 26}
            strokeWidth={plain ? 2.6 : 2.4}
          />
        </Pressable>
        <View pointerEvents="none" style={styles.titleWrap}>
          <Text style={styles.title}>{title}</Text>
        </View>
        {right ? <View style={styles.right}>{right}</View> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    flexDirection: "row",
    height: 78,
  },
  backButton: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 26,
    elevation: 1,
    height: 52,
    justifyContent: "center",
    marginLeft: 15,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    width: 52,
  },
  plainBack: {
    alignItems: "center",
    height: 52,
    justifyContent: "center",
    marginLeft: 12,
    width: 44,
  },
  titleWrap: {
    alignItems: "center",
    justifyContent: "center",
    left: 0,
    position: "absolute",
    right: 0,
  },
  title: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 17,
  },
  right: {
    position: "absolute",
    right: 18,
  },
});
