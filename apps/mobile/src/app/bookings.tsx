import { router } from "expo-router";
import { CalendarCheck } from "lucide-react-native";
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import ScreenHeader from "@/components/ScreenHeader";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import { formatStayRange } from "@/lib/date";
import { formatNights } from "@/lib/format";
import { formatPrice } from "@/lib/price";
import { useBooking } from "@/store/booking-context";
import { colors, fonts, useScreenInsets } from "@/theme";
import type { ConfirmedBooking } from "@/types";

export default function MyBookingsScreen() {
  const { bookings, setConfirmedBooking } = useBooking();
  const insets = useScreenInsets();

  const openBooking = (booking: ConfirmedBooking) => {
    setConfirmedBooking(booking);
    router.push({
      pathname: "/hotels/[slug]",
      params: { slug: booking.hotel.slug, booked: "1" },
    });
  };

  return (
    <View style={styles.screen}>
      <ScreenHeader title="My Bookings" variant="plain" />

      {bookings.length === 0 ? (
        <EmptyState
          buttonTitle="FIND HOTELS"
          icon={CalendarCheck}
          onPress={() => router.replace("/results")}
          text="Your confirmed bookings will appear here."
          title="No bookings yet"
        />
      ) : (
        <FlatList
          contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
          data={bookings}
          ItemSeparatorComponent={() => <View style={styles.gap} />}
          keyExtractor={(booking) => booking.code}
          renderItem={({ item }) => (
            <Pressable
              accessibilityRole="button"
              onPress={() => openBooking(item)}
              style={styles.cardWrap}
            >
              <Card style={styles.card}>
                <Image
                  resizeMode="cover"
                  source={item.hotel.image}
                  style={styles.image}
                />
                <View style={styles.info}>
                  <View style={styles.pill}>
                    <Text style={styles.pillText}>Confirmed</Text>
                  </View>
                  <Text numberOfLines={1} style={styles.name}>
                    {item.hotel.name}
                  </Text>
                  <Text style={styles.dates}>
                    {formatStayRange(item.checkIn, item.checkOut)}
                  </Text>
                  <View style={styles.bottom}>
                    <Text style={styles.ref}>Ref {item.code}</Text>
                    <Text style={styles.price}>
                      {formatPrice(item.pricing.total)}{" "}
                      <Text style={styles.nights}>
                        / {formatNights(item.pricing.nights)}
                      </Text>
                    </Text>
                  </View>
                </View>
              </Card>
            </Pressable>
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.white,
    flex: 1,
  },
  cardWrap: {
    paddingHorizontal: 15,
  },
  gap: {
    height: 16,
  },
  card: {
    flexDirection: "row",
    padding: 10,
  },
  image: {
    borderRadius: 12,
    height: 112,
    width: 100,
  },
  info: {
    flex: 1,
    marginLeft: 14,
    justifyContent: "space-between",
  },
  pill: {
    alignSelf: "flex-start",
    backgroundColor: colors.blush,
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  pillText: {
    color: colors.red,
    fontFamily: fonts.semibold,
    fontSize: 11.5,
  },
  name: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 15.5,
  },
  dates: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 12,
  },
  bottom: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  ref: {
    color: colors.gray,
    fontFamily: fonts.medium,
    fontSize: 11.5,
  },
  price: {
    color: colors.red,
    fontFamily: fonts.bold,
    fontSize: 15.5,
  },
  nights: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 11.5,
  },
});