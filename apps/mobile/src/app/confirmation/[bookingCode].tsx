import { router, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { BackHandler, ScrollView, StyleSheet, Text, View } from "react-native";
import BookingConfirmedView from "@/components/booking/BookingConfirmedView";
import Button from "@/components/ui/Button";
import ScreenFooter from "@/components/ui/ScreenFooter";
import { useBooking } from "@/store/booking-context";
import { colors, fonts, useScreenInsets } from "@/theme";

export default function BookingConfirmationScreen() {
  const { bookingCode } = useLocalSearchParams<{ bookingCode: string }>();
  const { confirmedBooking, resetBooking } = useBooking();
  const insets = useScreenInsets();

  const booking =
    confirmedBooking && confirmedBooking.code === bookingCode
      ? confirmedBooking
      : null;

  const goHome = () => {
    resetBooking();
    router.dismissTo("/");
  };

  // Payment is done: Android back must not return to the Payment screen.
  useEffect(() => {
    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      resetBooking();
      router.dismissTo("/");
      return true;
    });

    return () => subscription.remove();
  }, [resetBooking]);

  if (!booking) {
    return (
      <View style={[styles.screen, styles.missing, { paddingTop: insets.top }]}>
        <Text style={styles.missingTitle}>Booking not found</Text>
        <Text style={styles.missingText}>
          We could not find booking {bookingCode ?? ""} on this device.
        </Text>
        <View style={styles.missingButton}>
          <Button onPress={goHome} title="BACK TO HOME" />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 16, paddingTop: insets.top - 20 }}
        showsVerticalScrollIndicator={false}
      >
        <BookingConfirmedView booking={booking} />
      </ScrollView>
      <ScreenFooter>
        <Button
          onPress={() =>
            router.push({
              pathname: "/hotels/[slug]",
              params: { slug: booking.hotel.slug, booked: "1" },
            })
          }
          title="VIEW BOOKING"
        />
      </ScreenFooter>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.white,
    flex: 1,
  },
  missing: {
    justifyContent: "center",
  },
  missingTitle: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 20,
    textAlign: "center",
  },
  missingText: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 14,
    marginTop: 8,
    paddingHorizontal: 40,
    textAlign: "center",
  },
  missingButton: {
    marginTop: 30,
  },
});
