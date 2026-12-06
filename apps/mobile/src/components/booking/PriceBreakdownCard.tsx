import { StyleSheet, Text, View } from "react-native";
import { formatNights } from "@/lib/format";
import { formatPrice } from "@/lib/price";
import { colors, fonts } from "@/theme";
import type { StayPricing } from "@/types";

export default function PriceBreakdownCard({ pricing }: { pricing: StayPricing }) {
  return (
    <View>
      <Text style={styles.title}>Price Summary</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Room Price ({formatNights(pricing.nights)})</Text>
        <Text style={styles.value}>{formatPrice(pricing.roomPrice)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Taxes & Fees</Text>
        <Text style={styles.value}>{formatPrice(pricing.taxes)}</Text>
      </View>

      <View style={styles.rule} />

      <View style={styles.row}>
        <Text style={styles.totalLabel}>Total Price</Text>
        <Text style={styles.totalValue}>{formatPrice(pricing.total)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 14.5,
    marginBottom: 12,
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  label: {
    color: colors.ink,
    fontFamily: fonts.regular,
    fontSize: 13.5,
  },
  value: {
    color: colors.ink,
    fontFamily: fonts.medium,
    fontSize: 13.5,
  },
  rule: {
    backgroundColor: colors.line,
    height: 1,
    marginVertical: 8,
  },
  totalLabel: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 14.5,
  },
  totalValue: {
    color: colors.red,
    fontFamily: fonts.bold,
    fontSize: 17,
  },
});
