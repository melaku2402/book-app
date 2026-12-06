import { router } from "expo-router";
import { MapPin, Star } from "lucide-react-native";
import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts } from "@/theme";

export type HotelResultItem = {
  slug: string;
  name: string;
  city: string;
  rating: number;
  reviewCount?: number;
  pricePerNight: number;
  imageUrl?: string;
};

type Props = {
  hotel: HotelResultItem;
  currency?: string;
};

const PLACEHOLDER: ImageSourcePropType = require("../../../assets/images/placeholder-hotel.jpg");

export default function HotelResultCard({ hotel, currency = "$" }: Props) {
  const source: ImageSourcePropType = hotel.imageUrl ? { uri: hotel.imageUrl } : PLACEHOLDER;

  function openHotel() {
    router.push({
      pathname: "/hotel/[slug]",
      params: {
        slug: hotel.slug,
        name: hotel.name,
        city: hotel.city,
        rating: String(hotel.rating),
        price: String(hotel.pricePerNight),
      },
    });
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${hotel.name}, ${hotel.city}`}
      onPress={openHotel}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image source={source} style={styles.image} resizeMode="cover" />

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>
          {hotel.name}
        </Text>

        <View style={styles.row}>
          <MapPin color={colors.red} size={14} strokeWidth={2.4} />
          <Text style={styles.city} numberOfLines={1}>
            {hotel.city}
          </Text>
        </View>

        <View style={styles.bottom}>
          <View style={styles.row}>
            <Star color="#F5A623" fill="#F5A623" size={14} />
            <Text style={styles.rating}>{hotel.rating.toFixed(1)}</Text>
            {hotel.reviewCount ? (
              <Text style={styles.reviews}>({hotel.reviewCount})</Text>
            ) : null}
          </View>

          <Text style={styles.price}>
            {currency}
            {hotel.pricePerNight}
            <Text style={styles.perNight}> / night</Text>
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    elevation: 2,
    marginBottom: 16,
    marginHorizontal: 20,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  pressed: { opacity: 0.9 },
  image: { height: 170, width: "100%" },
  body: { padding: 14 },
  name: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 17 },
  row: { alignItems: "center", flexDirection: "row", gap: 5, marginTop: 5 },
  city: { color: colors.gray, fontFamily: fonts.regular, fontSize: 14, flexShrink: 1 },
  bottom: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },
  rating: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 14 },
  reviews: { color: colors.gray, fontFamily: fonts.regular, fontSize: 13 },
  price: { color: colors.red, fontFamily: fonts.bold, fontSize: 18, marginTop: 5 },
  perNight: { color: colors.gray, fontFamily: fonts.regular, fontSize: 12.5 },
});