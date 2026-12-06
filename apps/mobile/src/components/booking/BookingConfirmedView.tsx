import {
  BedDouble,
  CalendarDays,
  Check,
  Users,
  Wallet,
} from "lucide-react-native";
import {
  Image,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import DetailRow from "@/components/booking/DetailRow";
import Card from "@/components/ui/Card";
import RatingStars from "@/components/ui/RatingStars";
import {
  CHECK_IN_TIME,
  CHECK_OUT_TIME,
  formatStayDate,
} from "@/lib/date";
import { formatAddress, formatGuests, formatNights } from "@/lib/format";
import { formatPrice } from "@/lib/price";
import { colors, fonts } from "@/theme";
import type { ConfirmedBooking } from "@/types";

// x as a fraction of the screen width, y in points, rotation in degrees
const CONFETTI = [
  { x: 0.1, y: 22, r: 28, w: 10, h: 5, c: colors.red },
  { x: 0.2, y: 70, r: -20, w: 8, h: 4, c: "#C9C9CC" },
  { x: 0.27, y: 8, r: 50, w: 9, h: 5, c: "#F2A6A2" },
  { x: 0.4, y: 56, r: -35, w: 10, h: 5, c: colors.red },
  { x: 0.6, y: 12, r: 15, w: 8, h: 4, c: "#C9C9CC" },
  { x: 0.7, y: 62, r: -50, w: 10, h: 5, c: "#F2A6A2" },
  { x: 0.8, y: 30, r: 35, w: 9, h: 5, c: colors.red },
  { x: 0.9, y: 74, r: -15, w: 8, h: 4, c: "#C9C9CC" },
  { x: 0.93, y: 18, r: 60, w: 10, h: 5, c: colors.red },
  { x: 0.05, y: 56, r: 10, w: 8, h: 4, c: "#F2A6A2" },
];

const icon = { color: colors.red, size: 22, strokeWidth: 1.9 } as const;

export default function BookingConfirmedView({
  booking,
}: {
  booking: ConfirmedBooking;
}) {
  const { width } = useWindowDimensions();
  const { hotel, pricing } = booking;

  return (
    <View>
      <View style={styles.hero}>
        {CONFETTI.map((piece, index) => (
          <View
            key={index}
            style={{
              backgroundColor: piece.c,
              height: piece.h,
              left: piece.x * width,
              position: "absolute",
              top: piece.y,
              transform: [{ rotate: `${piece.r}deg` }],
              width: piece.w,
            }}
          />
        ))}
        <View style={styles.badgeOuter}>
          <View style={styles.badgeInner}>
            <Check color={colors.white} size={28} strokeWidth={3.4} />
          </View>
        </View>
      </View>

      <Text style={styles.title}>Booking Confirmed!</Text>
      <Text style={styles.subtitle}>
        Your booking has been confirmed and we have sent the details to your
        email.
      </Text>

      <Card style={styles.card}>
        <View style={styles.hotelRow}>
          <Image resizeMode="cover" source={hotel.image} style={styles.image} />
          <View style={styles.hotelText}>
            <Text numberOfLines={1} style={styles.name}>
              {hotel.name}
            </Text>
            <View style={styles.stars}>
              <RatingStars rating={hotel.rating} reviews={hotel.reviews} />
            </View>
            <Text style={styles.address}>{formatAddress(hotel.address)}</Text>
          </View>
        </View>

        <View style={styles.rows}>
          <DetailRow
            accent
            icon={<CalendarDays {...icon} />}
            label="Check-in"
            sub={CHECK_IN_TIME}
            value={formatStayDate(booking.checkIn)}
          />
          <DetailRow
            accent
            icon={<CalendarDays {...icon} />}
            label="Check-out"
            sub={CHECK_OUT_TIME}
            value={formatStayDate(booking.checkOut)}
          />
          <DetailRow
            icon={<BedDouble {...icon} />}
            label="Room Type"
            value={booking.roomType}
          />
          <DetailRow
            icon={<Users {...icon} />}
            label="Guests & Rooms"
            value={formatGuests(booking.adults, booking.rooms)}
          />
          <DetailRow
            accent
            icon={<Wallet {...icon} />}
            label="Total Price"
            sub={`/ ${formatNights(pricing.nights)}`}
            value={formatPrice(pricing.total)}
          />
        </View>
      </Card>

      <Text style={styles.code}>Booking reference: {booking.code}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: "center",
    height: 150,
    justifyContent: "flex-end",
  },
  badgeOuter: {
    alignItems: "center",
    backgroundColor: "#FDE3E1",
    borderRadius: 42,
    height: 84,
    justifyContent: "center",
    width: 84,
  },
  badgeInner: {
    alignItems: "center",
    backgroundColor: colors.red,
    borderRadius: 28,
    height: 56,
    justifyContent: "center",
    width: 56,
  },
  title: {
    color: colors.ink,
    fontFamily: fonts.bold,
    fontSize: 23,
    marginTop: 20,
    textAlign: "center",
  },
  subtitle: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
    paddingHorizontal: 56,
    textAlign: "center",
  },
  card: {
    marginHorizontal: 15,
    marginTop: 26,
    paddingBottom: 6,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  hotelRow: {
    flexDirection: "row",
  },
  image: {
    borderRadius: 11,
    height: 92,
    width: 92,
  },
  hotelText: {
    flex: 1,
    marginLeft: 14,
  },
  name: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 15.5,
  },
  stars: {
    marginTop: 6,
  },
  address: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 12.5,
    lineHeight: 18,
    marginTop: 8,
  },
  rows: {
    marginTop: 8,
  },
  code: {
    color: colors.gray,
    fontFamily: fonts.medium,
    fontSize: 12.5,
    marginTop: 16,
    textAlign: "center",
  },
});
