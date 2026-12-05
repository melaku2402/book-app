import { router } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts, useScreenInsets } from "@/theme";

type ScreenHeaderProps = {
  title: string;
};

export default function ScreenHeader({ title }: ScreenHeaderProps) {
  const insets = useScreenInsets();

  return (
    <View style={{ paddingTop: insets.top }}>
      <View style={styles.row}>
        <Pressable
          accessibilityLabel="Go back"
          accessibilityRole="button"
          hitSlop={8}
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ChevronLeft color={colors.ink} size={26} strokeWidth={2.4} />
        </Pressable>
        <View pointerEvents="none" style={styles.titleWrap}>
          <Text style={styles.title}>{title}</Text>
        </View>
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
});