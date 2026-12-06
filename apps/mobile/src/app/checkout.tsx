import { Redirect, router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import PaymentMethodSelector from "@/components/booking/PaymentMethodSelector";
import PaymentSummaryCard from "@/components/booking/PaymentSummaryCard";
import PriceBreakdownCard from "@/components/booking/PriceBreakdownCard";
import ScreenHeader from "@/components/ScreenHeader";
import Button from "@/components/ui/Button";
import ScreenFooter from "@/components/ui/ScreenFooter";
import { createBooking } from "@/lib/api";
import { useBookingFlow } from "@/hooks/useBookingFlow";
import { colors, fonts } from "@/theme";

export default function PaymentScreen() {
  const flow = useBookingFlow();
  const { selectedHotel, guest, pricing, checkOut } = flow;
  const [paying, setPaying] = useState(false);
  const [failed, setFailed] = useState(false);

  // Steps before this one are incomplete (e.g. app reloaded): start over.
  if (!selectedHotel || !guest || !pricing || !checkOut) {
    return <Redirect href="/" />;
  }

  const payNow = async () => {
    setPaying(true);
    setFailed(false);

    try {
      const { code } = await createBooking();

      flow.setConfirmedBooking({
        code,
        hotel: selectedHotel,
        checkIn: flow.checkIn,
        checkOut,
        roomType: flow.roomType,
        adults: flow.adults,
        rooms: flow.rooms,
        pricing,
        guest,
        paymentMethod: flow.paymentMethod,
      });
      router.replace({
        pathname: "/confirmation/[bookingCode]",
        params: { bookingCode: code },
      });
    } catch {
      setFailed(true);
      setPaying(false);
    }
  };

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Payment" tone="red" variant="plain" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <PaymentSummaryCard
          checkIn={flow.checkIn}
          checkOut={checkOut}
          hotel={selectedHotel}
          nights={pricing.nights}
          roomType={flow.roomType}
          total={pricing.total}
        />

        <Text style={styles.section}>Select Payment Method</Text>
        <PaymentMethodSelector
          onChange={flow.setPaymentMethod}
          value={flow.paymentMethod}
        />

        <View style={styles.summary}>
          <PriceBreakdownCard pricing={pricing} />
        </View>

        {failed ? (
          <Text style={styles.error}>
            The payment could not be completed. Please try again.
          </Text>
        ) : null}
      </ScrollView>
      <ScreenFooter>
        <Button loading={paying} onPress={payNow} title="PAY NOW" />
      </ScreenFooter>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.white,
    flex: 1,
  },
  content: {
    paddingBottom: 16,
    paddingHorizontal: 20,
    paddingTop: 2,
  },
  section: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 14.5,
    marginBottom: 12,
    marginTop: 24,
  },
  summary: {
    marginTop: 14,
  },
  error: {
    color: colors.red,
    fontFamily: fonts.regular,
    fontSize: 13,
    marginTop: 14,
    textAlign: "center",
  },
});
