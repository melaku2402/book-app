import { BedDouble, Users } from "lucide-react-native";
import { Image, StyleSheet, Text, View } from "react-native";
import Card from "@/components/ui/Card";
import RatingStars from "@/components/ui/RatingStars";
import DetailRow from "@/components/booking/DetailRow";
import { formatStayDate } from "@/lib/date";
import { formatAddress, formatGuests, formatNights } from "@/lib/format";
import { formatPrice } from "@/lib/price";
import { colors, fonts } from "@/theme";
import type { Hotel, RoomType, StayPricing } from "@/types";

type BookingDetailsSummaryProps = {
  hotel: Hotel;
  checkIn: Date;
  checkOut: Date;
  roomType: RoomType;
  adults: number;
  rooms: number;
  pricing: StayPricing;
};

export default function BookingDetailsSummary({
  hotel,
  checkIn,
  checkOut,
  roomType,
  adults,
  rooms,
  pricing,
}: BookingDetailsSummaryProps) {
  return (
    <View>
      <View style={styles.hotelRow}>
        <Image resizeMode="cover" source={hotel.image} style={styles.image} />
        <View style={styles.hotelText}>
          <Text numberOfLines={2} style={styles.name}>
            {hotel.name}
          </Text>
          <View style={styles.stars}>
            <RatingStars rating={hotel.rating} reviews={hotel.reviews} />
          </View>
          <Text style={styles.address}>{formatAddress(hotel.address)}</Text>
        </View>
      </View>

      <Card style={styles.dates}>
        <View style={styles.dateCol}>
          <Text style={styles.dateLabel}>Check-in</Text>
          <Text style={styles.dateValue}>{formatStayDate(checkIn)}</Text>
        </View>
        <View style={styles.dateDivider} />
        <View style={styles.dateCol}>
          <Text style={styles.dateLabel}>Check-out</Text>
          <Text style={styles.dateValue}>{formatStayDate(checkOut)}</Text>
        </View>
      </Card>

      <View style={styles.rows}>
        <DetailRow
          icon={<BedDouble color={colors.red} size={22} strokeWidth={1.9} />}
          label="Room Type"
          value={roomType}
        />
        <View style={styles.rule} />
        <DetailRow
          icon={<Users color={colors.red} size={22} strokeWidth={1.9} />}
          label="Guests & Rooms"
          value={formatGuests(adults, rooms)}
        />
      </View>

      <View style={styles.total}>
        <Text style={styles.totalLabel}>Total Price</Text>
        <View style={styles.totalValue}>
          <Text style={styles.totalPrice}>{formatPrice(pricing.total)}</Text>
          <Text style={styles.totalNights}>/ {formatNights(pricing.nights)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hotelRow: {
    flexDirection: "row",
    paddingHorizontal: 15,
  },
  image: {
    borderRadius: 12,
    height: 112,
    width: 150,
  },
  hotelText: {
    flex: 1,
    marginLeft: 16,
  },
  name: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 21,
  },
  stars: {
    marginTop: 6,
  },
  address: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 12.5,
    lineHeight: 18,
    marginTop: 9,
  },
  dates: {
    flexDirection: "row",
    marginHorizontal: 15,
    marginTop: 26,
    paddingVertical: 18,
  },
  dateCol: {
    flex: 1,
    paddingHorizontal: 20,
  },
  dateDivider: {
    backgroundColor: colors.border,
    width: 1,
  },
  dateLabel: {
    color: colors.ink,
    fontFamily: fonts.medium,
    fontSize: 13,
  },
  dateValue: {
    color: colors.red,
    fontFamily: fonts.semibold,
    fontSize: 13.5,
    marginTop: 9,
  },
  rows: {
    marginHorizontal: 26,
    marginTop: 18,
  },
  rule: {
    backgroundColor: colors.line,
    height: 1,
  },
  total: {
    alignItems: "center",
    borderTopColor: colors.line,
    borderTopWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 26,
    marginTop: 6,
    paddingTop: 22,
  },
  totalLabel: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 16,
  },
  totalValue: {
    alignItems: "flex-end",
  },
  totalPrice: {
    color: colors.red,
    fontFamily: fonts.bold,
    fontSize: 25,
    lineHeight: 30,
  },
  totalNights: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 13,
    marginTop: 2,
  },
});
