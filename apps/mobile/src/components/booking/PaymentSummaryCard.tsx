import { Image, StyleSheet, Text, View } from "react-native";
import RatingStars from "@/components/ui/RatingStars";
import { formatStayRange } from "@/lib/date";
import { formatNights } from "@/lib/format";
import { formatPrice } from "@/lib/price";
import { colors, fonts } from "@/theme";
import type { Hotel, RoomType } from "@/types";

type PaymentSummaryCardProps = {
  hotel: Hotel;
  roomType: RoomType;
  nights: number;
  checkIn: Date;
  checkOut: Date;
  total: number;
};

/** The pink hotel recap at the top of the Payment screen. */
export default function PaymentSummaryCard({
  hotel,
  roomType,
  nights,
  checkIn,
  checkOut,
  total,
}: PaymentSummaryCardProps) {
  return (
    <View style={styles.card}>
      <Image resizeMode="cover" source={hotel.image} style={styles.image} />
      <View style={styles.text}>
        <Text numberOfLines={1} style={styles.name}>
          {hotel.name}
        </Text>
        <View style={styles.stars}>
          <RatingStars rating={hotel.rating} reviews={hotel.reviews} size={12} textSize={11.5} />
        </View>
        <Text style={styles.line}>
          {roomType} / {formatNights(nights)}
        </Text>
        <Text style={styles.line}>{formatStayRange(checkIn, checkOut)}</Text>
      </View>
      <Text style={styles.price}>{formatPrice(total)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.blush,
    borderRadius: 14,
    flexDirection: "row",
    padding: 12,
  },
  image: {
    borderRadius: 9,
    height: 98,
    width: 78,
  },
  text: {
    flex: 1,
    marginLeft: 14,
  },
  name: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 15,
  },
  stars: {
    marginTop: 5,
  },
  line: {
    color: colors.ink,
    fontFamily: fonts.regular,
    fontSize: 12.5,
    lineHeight: 18,
    marginTop: 4,
  },
  price: {
    alignSelf: "flex-end",
    color: colors.red,
    fontFamily: fonts.bold,
    fontSize: 17,
  },
});
