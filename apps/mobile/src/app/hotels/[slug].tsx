import { Redirect, router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import BookingDetailsSummary from "@/components/hotels/BookingDetailsSummary";
import ScreenHeader from "@/components/ScreenHeader";
import Button from "@/components/ui/Button";
import ScreenFooter from "@/components/ui/ScreenFooter";
import { getHotel } from "@/lib/api";
import { computeStay } from "@/lib/price";
import { useBookingFlow } from "@/hooks/useBookingFlow";
import { useAuth } from "@/store/auth-context";
import { colors, fonts } from "@/theme";

/** "Booking Details": review step, also shows a finished booking (?booked=1). */
export default function BookingDetailsScreen() {
  const { slug, booked } = useLocalSearchParams<{ slug: string; booked?: string }>();
  const flow = useBookingFlow();
  const { user } = useAuth();
  const { selectedHotel, setSelectedHotel, confirmedBooking, resetBooking } = flow;
  const [missing, setMissing] = useState(false);

  const viewingBooked = booked === "1" && confirmedBooking !== null;

  // Opened without going through the results (deep link): load the hotel.
  useEffect(() => {
    if (viewingBooked || selectedHotel?.slug === slug || !slug) return;
    let cancelled = false;

    getHotel(slug).then((hotel) => {
      if (cancelled) return;
      if (hotel) setSelectedHotel(hotel);
      else setMissing(true);
    });

    return () => {
      cancelled = true;
    };
  }, [slug, selectedHotel?.slug, viewingBooked, setSelectedHotel]);

  if (viewingBooked && confirmedBooking) {
    return (
      <View style={styles.screen}>
        <ScreenHeader title="Booking Details" variant="plain" />
        <ScrollView showsVerticalScrollIndicator={false}>
          <BookingDetailsSummary
            adults={confirmedBooking.adults}
            checkIn={confirmedBooking.checkIn}
            checkOut={confirmedBooking.checkOut}
            hotel={confirmedBooking.hotel}
            pricing={confirmedBooking.pricing}
            roomType={confirmedBooking.roomType}
            rooms={confirmedBooking.rooms}
          />
        </ScrollView>
        <ScreenFooter>
          <Button
            onPress={() => {
              resetBooking();
              router.dismissTo("/");
            }}
            title="BACK TO HOME"
          />
        </ScreenFooter>
      </View>
    );
  }

  if (!flow.checkOut) return <Redirect href="/search" />;
  if (missing) return <Redirect href="/results" />;

  if (!selectedHotel || selectedHotel.slug !== slug) {
    return (
      <View style={styles.screen}>
        <ScreenHeader title="Booking Details" variant="plain" />
        <View style={styles.center}>
          <ActivityIndicator color={colors.red} size="large" />
          <Text style={styles.loading}>Loading hotel…</Text>
        </View>
      </View>
    );
  }

  const pricing = computeStay(selectedHotel, {
    nights: flow.nights,
    roomType: flow.roomType,
    rooms: flow.rooms,
  });

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Booking Details" variant="plain" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <BookingDetailsSummary
          adults={flow.adults}
          checkIn={flow.checkIn}
          checkOut={flow.checkOut}
          hotel={selectedHotel}
          pricing={pricing}
          roomType={flow.roomType}
          rooms={flow.rooms}
        />
      </ScrollView>
      <ScreenFooter>
        <Button
          onPress={() =>
            // Booking needs an account: log in first, then continue here.
            user
              ? router.push("/guest-details")
              : router.push({
                  pathname: "/login",
                  params: { redirect: "/guest-details" },
                })
          }
          title="CONFIRM BOOKING"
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
  center: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  loading: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 14,
    marginTop: 12,
  },
});