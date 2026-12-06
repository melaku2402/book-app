import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, fonts } from "@/theme";

type DetailRowProps = {
  icon: ReactNode;
  label: string;
  value: string;
  /** Small grey line under the value (e.g. the check-in time). */
  sub?: string;
  /** Red bold value, used for dates. */
  accent?: boolean;
};

export default function DetailRow({ icon, label, value, sub, accent }: DetailRowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.icon}>{icon}</View>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.valueWrap}>
        <Text style={[styles.value, accent && styles.accent]}>{value}</Text>
        {sub ? <Text style={styles.sub}>{sub}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    flexDirection: "row",
    minHeight: 62,
  },
  icon: {
    alignItems: "center",
    width: 30,
  },
  label: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 13.5,
    marginLeft: 14,
  },
  valueWrap: {
    alignItems: "flex-end",
    flex: 1,
  },
  value: {
    color: colors.muted,
    fontFamily: fonts.medium,
    fontSize: 13.5,
  },
  accent: {
    color: colors.red,
    fontFamily: fonts.semibold,
  },
  sub: {
    color: colors.gray,
    fontFamily: fonts.regular,
    fontSize: 12,
    marginTop: 3,
  },
});
