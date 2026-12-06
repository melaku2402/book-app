import { Apple, CreditCard } from "lucide-react-native";
import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts } from "@/theme";
import type { PaymentMethodId } from "@/types";

type PaymentMethodSelectorProps = {
  value: PaymentMethodId;
  onChange: (method: PaymentMethodId) => void;
};

const PayBadge = ({ children }: { children: ReactNode }) => (
  <View style={styles.badge}>{children}</View>
);

// Built lazily: `styles` is defined below, so this must not run at import time.
const buildMethods = (): { id: PaymentMethodId; label: string; icon: ReactNode }[] => [
  {
    id: "card",
    label: "Credit / Debit Card",
    icon: <CreditCard color="#222222" size={26} strokeWidth={1.7} />,
  },
  {
    id: "paypal",
    label: "PayPal",
    icon: <Text style={styles.paypal}>P</Text>,
  },
  {
    id: "applepay",
    label: "Apple Pay",
    icon: (
      <PayBadge>
        <Apple color="#111111" fill="#111111" size={11} />
        <Text style={styles.badgeText}>Pay</Text>
      </PayBadge>
    ),
  },
  {
    id: "googlepay",
    label: "Google Pay",
    icon: (
      <PayBadge>
        <Text style={[styles.badgeText, styles.google]}>G</Text>
        <Text style={styles.badgeText}> Pay</Text>
      </PayBadge>
    ),
  },
];

export default function PaymentMethodSelector({
  value,
  onChange,
}: PaymentMethodSelectorProps) {
  const methods = buildMethods();

  return (
    <View accessibilityRole="radiogroup">
      {methods.map(({ id, label, icon }) => {
        const selected = value === id;

        return (
          <Pressable
            accessibilityLabel={label}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            key={id}
            onPress={() => onChange(id)}
            style={[styles.row, selected && styles.rowSelected]}
          >
            <View style={styles.icon}>{icon}</View>
            <Text style={styles.label}>{label}</Text>
            <View style={[styles.radio, selected && styles.radioSelected]}>
              {selected && <View style={styles.radioDot} />}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    borderColor: "transparent",
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: "row",
    height: 56,
    marginBottom: 10,
    paddingHorizontal: 16,
  },
  rowSelected: {
    backgroundColor: colors.blush,
    borderColor: "#F2A6A2",
  },
  icon: {
    alignItems: "center",
    width: 44,
  },
  label: {
    color: colors.ink,
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 13.5,
    marginLeft: 14,
  },
  radio: {
    alignItems: "center",
    borderColor: "#C9C9C9",
    borderRadius: 11,
    borderWidth: 1.5,
    height: 22,
    justifyContent: "center",
    width: 22,
  },
  radioSelected: {
    borderColor: colors.red,
  },
  radioDot: {
    backgroundColor: colors.red,
    borderRadius: 6,
    height: 12,
    width: 12,
  },
  paypal: {
    color: "#1F4FA8",
    fontFamily: fonts.bold,
    fontSize: 24,
    fontStyle: "italic",
  },
  badge: {
    alignItems: "center",
    borderColor: "#2A2A2A",
    borderRadius: 5,
    borderWidth: 1,
    flexDirection: "row",
    height: 24,
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  badgeText: {
    color: "#111111",
    fontFamily: fonts.semibold,
    fontSize: 11,
  },
  google: {
    color: "#4285F4",
  },
});
