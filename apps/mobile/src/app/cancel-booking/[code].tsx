import { format, parseISO } from "date-fns";
import { router, useLocalSearchParams } from "expo-router";
import { CheckCircle2, Info } from "lucide-react-native";
import { useMemo, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import ScreenHeader from "@/components/ScreenHeader";
import { getCancelInfo, FREE_CANCEL_HOURS } from "@/lib/cancellation";
import { CURRENCY } from "@/lib/hotel-details";
import { cancelBookingLocal, useAppLocal } from "@/store/app-local";
import { colors, fonts, useScreenInsets } from "@/theme";

type Params = {
  code: string;
  hotel?: string;
  checkIn?: string;
  checkOut?: string;
  total?: string;
  nights?: string;
};

const REASONS = ["Change of plans", "Dates changed", "Found a better price", "Other"];

const money = (value: number) => `${CURRENCY}${value.toFixed(2).replace(/\.00$/, "")}`;

function shortDate(iso?: string) {
  if (!iso) return "-";
  const date = parseISO(iso);
  return Number.isNaN(date.getTime()) ? "-" : format(date, "d MMM yyyy");
}

export default function CancelBookingScreen() {
  const params = useLocalSearchParams<Params>();
  const insets = useScreenInsets();
  const { cancelled } = useAppLocal();
  const [reason, setReason] = useState<string | null>(null);

  const code = params.code ?? "";
  const total = Number(params.total ?? 0);
  const nights = Number(params.nights ?? 1);
  const info = useMemo(
    () => getCancelInfo(params.checkIn ?? "", total, nights),
    [params.checkIn, total, nights],
  );
  const alreadyCancelled = !!cancelled[code];

  function confirm() {
    Alert.alert(
      "Cancel this booking?",
      info.isFree
        ? "You will get a full refund."
        : `A fee of ${money(info.fee)} will be charged.`,
      [
        { text: "Keep booking", style: "cancel" },
        {
          text: "Yes, cancel",
          style: "destructive",
          onPress: () => cancelBookingLocal(code, reason ?? "Not given"),
        },
      ],
    );
  }

  if (alreadyCancelled) {
    return (
      <View style={styles.screen}>
        <ScreenHeader title="Booking cancelled" />
        <View style={styles.done}>
          <CheckCircle2 color="#1E9E5A" size={72} strokeWidth={1.8} />
          <Text style={styles.doneTitle}>Booking cancelled</Text>
          <Text style={styles.doneText}>
            Booking {code} at {params.hotel} was cancelled.
            {info.refund > 0
              ? ` Your refund of ${money(info.refund)} will return to your original payment method in 5 to 7 working days.`
              : ""}
          </Text>
        </View>
        <View style={[styles.bottom, { paddingBottom: insets.bottom }]}>
          <Pressable onPress={() => router.replace("/bookings")} style={styles.primary}>
            <Text style={styles.primaryText}>BACK TO MY BOOKINGS</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  if (!info.canCancel) {
    return (
      <View style={styles.screen}>
        <ScreenHeader title="Cancel booking" />
        <View style={styles.done}>
          <Info color={colors.gray} size={64} strokeWidth={1.6} />
          <Text style={styles.doneTitle}>Cannot cancel</Text>
          <Text style={styles.doneText}>
            Check-in time has passed, so this booking can no longer be cancelled online.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Cancel booking" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
      >
        <View style={styles.card}>
          <Text style={styles.hotel}>{params.hotel ?? "Your hotel"}</Text>
          <Text style={styles.meta}>
            {shortDate(params.checkIn)} - {shortDate(params.checkOut)} · {nights}{" "}
            {nights === 1 ? "night" : "nights"}
          </Text>
          <Text style={styles.meta}>Booking code: {code}</Text>
        </View>

        <View style={[styles.policy, info.isFree ? styles.policyFree : styles.policyFee]}>
          <Text style={styles.policyTitle}>
            {info.isFree ? "Free cancellation" : "A cancellation fee applies"}
          </Text>
          <Text style={styles.policyText}>
            {info.isFree
              ? `You can cancel for free until ${FREE_CANCEL_HOURS} hours before check-in${
                  info.deadline ? ` (${format(info.deadline, "d MMM, HH:mm")})` : ""
                }.`
              : `Free cancellation ended ${FREE_CANCEL_HOURS} hours before check-in. The first night is charged.`}
          </Text>
        </View>

        <View style={styles.card}>
          <Line label="Booking total" value={money(total)} />
          <Line label="Cancellation fee" value={info.fee > 0 ? `- ${money(info.fee)}` : money(0)} />
          <Line label="You get back" value={money(info.refund)} strong last />
          <Text style={styles.note}>
            Refunds return to your original payment method in 5 to 7 working days. If you
            chose to pay at the hotel, nothing is charged.
          </Text>
        </View>

        <Text style={styles.reasonTitle}>Why are you cancelling? (optional)</Text>
        <View style={styles.chips}>
          {REASONS.map((item) => (
            <Pressable
              key={item}
              accessibilityRole="button"
              onPress={() => setReason(reason === item ? null : item)}
              style={[styles.chip, reason === item && styles.chipOn]}
            >
              <Text style={[styles.chipText, reason === item && styles.chipTextOn]}>{item}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.bottom, { paddingBottom: insets.bottom }]}>
        <Pressable onPress={confirm} style={styles.danger}>
          <Text style={styles.primaryText}>CANCEL BOOKING</Text>
        </Pressable>
        <Pressable onPress={() => router.back()} hitSlop={10} style={styles.keep}>
          <Text style={styles.keepText}>Keep my booking</Text>
        </Pressable>
      </View>
    </View>
  );
}

function Line({
  label,
  value,
  strong,
  last,
}: {
  label: string;
  value: string;
  strong?: boolean;
  last?: boolean;
}) {
  return (
    <View style={[styles.line, !last && styles.lineBorder]}>
      <Text style={[styles.lineLabel, strong && styles.lineStrong]}>{label}</Text>
      <Text style={[styles.lineValue, strong && styles.lineStrong]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#FAFAFB", flex: 1 },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    marginHorizontal: 18,
    marginTop: 14,
    padding: 18,
  },
  hotel: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 18 },
  meta: { color: colors.gray, fontFamily: fonts.regular, fontSize: 14, marginTop: 6 },
  policy: { borderRadius: 16, marginHorizontal: 18, marginTop: 14, padding: 16 },
  policyFree: { backgroundColor: "#E7F6EE" },
  policyFee: { backgroundColor: "#FFF3E0" },
  policyTitle: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 15.5 },
  policyText: {
    color: "#444444",
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },
  line: { alignItems: "center", flexDirection: "row", justifyContent: "space-between", paddingVertical: 12 },
  lineBorder: { borderBottomColor: colors.line, borderBottomWidth: 1 },
  lineLabel: { color: colors.gray, fontFamily: fonts.regular, fontSize: 15 },
  lineValue: { color: colors.ink, fontFamily: fonts.medium, fontSize: 15 },
  lineStrong: { color: colors.ink, fontFamily: fonts.bold, fontSize: 16.5 },
  note: { color: colors.gray, fontFamily: fonts.regular, fontSize: 12.5, lineHeight: 18, marginTop: 10 },
  reasonTitle: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 15.5,
    marginHorizontal: 18,
    marginTop: 22,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginHorizontal: 18, marginTop: 12 },
  chip: {
    backgroundColor: colors.white,
    borderColor: "#e5e5e5",
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  chipOn: { backgroundColor: colors.onRed, borderColor: colors.red },
  chipText: { color: colors.ink, fontFamily: fonts.medium, fontSize: 13.5 },
  chipTextOn: { color: colors.red },
  bottom: {
    backgroundColor: colors.white,
    borderTopColor: colors.line,
    borderTopWidth: 1,
    bottom: 0,
    left: 0,
    paddingHorizontal: 22,
    paddingTop: 14,
    position: "absolute",
    right: 0,
  },
  danger: {
    alignItems: "center",
    backgroundColor: colors.crimson,
    borderRadius: 11,
    height: 58,
    justifyContent: "center",
  },
  primary: {
    alignItems: "center",
    backgroundColor: colors.red,
    borderRadius: 11,
    height: 58,
    justifyContent: "center",
  },
  primaryText: { color: colors.onRed, fontFamily: fonts.semibold, fontSize: 16 },
  keep: { alignItems: "center", paddingVertical: 12 },
  keepText: { color: colors.red, fontFamily: fonts.semibold, fontSize: 15 },
  done: { alignItems: "center", flex: 1, paddingHorizontal: 30, paddingTop: 70 },
  doneTitle: { color: colors.ink, fontFamily: fonts.bold, fontSize: 24, marginTop: 18 },
  doneText: {
    color: colors.gray,
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
    textAlign: "center",
  },
});