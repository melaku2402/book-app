import { router } from "expo-router";
import { MapPin, Star } from "lucide-react-native";
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { CURRENCY } from "@/lib/hotel-details";
import { POPULAR_HOTELS, PopularHotel } from "@/lib/home-data";
import { colors, fonts } from "@/theme";

const PLACEHOLDER = require("../../../assets/images/placeholder-hotel.jpg");

function openHotel(hotel: PopularHotel) {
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

export default function PopularHotels() {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Popular hotels</Text>
      <FlatList
        data={POPULAR_HOTELS}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.slug}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${item.name}, ${item.city}`}
            onPress={() => openHotel(item)}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
          >
            <Image source={PLACEHOLDER} style={styles.image} resizeMode="cover" />
            <View style={styles.ratingPill}>
              <Star color="#F5A623" fill="#F5A623" size={12} />
              <Text style={styles.ratingText}>{item.rating.toFixed(1)}</Text>
            </View>
            <View style={styles.body}>
              <Text numberOfLines={1} style={styles.name}>
                {item.name}
              </Text>
              <View style={styles.cityRow}>
                <MapPin color={colors.gray} size={13} />
                <Text numberOfLines={1} style={styles.city}>
                  {item.city}
                </Text>
              </View>
              <Text style={styles.price}>
                {CURRENCY}
                {item.pricePerNight}
                <Text style={styles.perNight}> / night</Text>
              </Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 26 },
  title: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 19,
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  list: { gap: 14, paddingBottom: 8, paddingHorizontal: 20 },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    elevation: 3,
    overflow: "hidden",
    shadowColor: "#1A2340",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.09,
    shadowRadius: 10,
    width: 210,
  },
  pressed: { opacity: 0.88 },
  image: { height: 130, width: "100%" },
  ratingPill: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 12,
    flexDirection: "row",
    gap: 4,
    left: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    position: "absolute",
    top: 10,
  },
  ratingText: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 12.5 },
  body: { padding: 12 },
  name: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 15.5 },
  cityRow: { alignItems: "center", flexDirection: "row", gap: 4, marginTop: 4 },
  city: { color: colors.gray, flexShrink: 1, fontFamily: fonts.regular, fontSize: 13 },
  price: { color: colors.red, fontFamily: fonts.bold, fontSize: 16.5, marginTop: 8 },
  perNight: { color: colors.gray, fontFamily: fonts.regular, fontSize: 12 },
});