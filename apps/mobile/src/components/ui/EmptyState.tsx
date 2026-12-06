import type { LucideIcon } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import Button from "@/components/ui/Button";
import { colors, fonts } from "@/theme";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  text: string;
  buttonTitle?: string;
  onPress?: () => void;
};

export default function EmptyState({
  icon: Icon,
  title,
  text,
  buttonTitle,
  onPress,
}: EmptyStateProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.circle}>
        <Icon color={colors.red} size={34} strokeWidth={1.8} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.text}>{text}</Text>
      {buttonTitle && onPress ? (
        <View style={styles.button}>
          <Button onPress={onPress} title={buttonTitle} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    paddingBottom: 60,
    paddingHorizontal: 20,
  },
  circle: {
    alignItems: "center",
    backgroundColor: colors.blush,
    borderRadius: 48,
    height: 96,
    justifyContent: "center",
    width: 96,
  },
  title: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 19,
    marginTop: 22,
  },
  text: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    paddingHorizontal: 30,
    textAlign: "center",
  },
  button: {
    alignSelf: "stretch",
    marginTop: 30,
  },
});