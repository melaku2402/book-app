import { router, useLocalSearchParams } from "expo-router";
import {
  Car,
  Coffee,
  Dumbbell,
  MapPin,
  Navigation,
  Sparkles,
  Star,
  Utensils,
  Waves,
  Wifi,
  Wind,
} from "lucide-react-native";
import { useMemo, useState } from "react";
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import HotelGallery from "@/components/hotels/HotelGallery";
import Button from "@/components/ui/Button";
import {
  CURRENCY,
  getHotelDetails,
  HotelFacility,
  ratingLabel,
} from "@/lib/hotel-details";
import { colors, fonts, useScreenInsets } from "@/theme";

const FACILITY_ICONS: Record<HotelFacility["icon"], typeof Wifi> = {
  wifi: Wifi,
  parking: Car,
  pool: Waves,
  gym: Dumbbell,
  restaurant: Utensils,
  ac: Wind,
  spa: Sparkles,
  breakfast: Coffee,
};

// Optional params the results card can pass so this screen matches the list.
type Params = {
  slug: string;
  name?: string;
  city?: string;
  rating?: string;
  price?: string;
};

export default function HotelDetailsScreen() {
  const params = useLocalSearchParams<Params>();
  const insets = useScreenInsets();
  const [expanded, setExpanded] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const hotel = useMemo(
    () =>
      getHotelDetails(params.slug ?? "hotel", {
        name: params.name,
        city: params.city,
        rating: params.rating ? Number(params.rating) : undefined,
        pricePerNight: params.price ? Number(params.price) : undefined,
      }),
    [params.slug, params.name, params.city, params.rating, params.price],
  );

  const reviews = showAllReviews ? hotel.reviews : hotel.reviews.slice(0, 2);

  function openMap() {
    Linking.openURL(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotel.address)}`,
    ).catch(() => {});
  }

  function selectRoom() {
    // Goes to your existing Booking Details screen.
    router.push({ pathname: "/hotels/[slug]", params: { slug: hotel.slug } });
  }

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
      >
        <HotelGallery photos={hotel.photos} />

        <View style={styles.sheet}>
          <Text style={styles.name}>{hotel.name}</Text>

          <View style={styles.row}>
            <MapPin color={colors.red} size={16} strokeWidth={2.4} />
            <Text style={styles.sub}>{hotel.city}, Ethiopia</Text>
          </View>

          <View style={styles.row}>
            <Star color="#F5A623" fill="#F5A623" size={16} />
            <Text style={styles.ratingNumber}>{hotel.rating.toFixed(1)}</Text>
            <Text style={styles.sub}>
              {ratingLabel(hotel.rating)} · {hotel.reviewCount} reviews
            </Text>
          </View>

          <Text style={styles.sectionTitle}>About this hotel</Text>
          <Text style={styles.body} numberOfLines={expanded ? undefined : 4}>
            {hotel.description}
          </Text>
          <Pressable onPress={() => setExpanded((v) => !v)} hitSlop={8}>
            <Text style={styles.link}>{expanded ? "Show less" : "Read more"}</Text>
          </Pressable>

          <Text style={styles.sectionTitle}>Popular facilities</Text>
          <View style={styles.facilityGrid}>
            {hotel.facilities.map((facility) => {
              const Icon = FACILITY_ICONS[facility.icon];
              return (
                <View key={facility.id} style={styles.facility}>
                  <View style={styles.facilityIcon}>
                    <Icon color={colors.red} size={20} strokeWidth={2.2} />
                  </View>
                  <Text style={styles.facilityLabel}>{facility.label}</Text>
                </View>
              );
            })}
          </View>

          <Text style={styles.sectionTitle}>Check-in and check-out</Text>
          <View style={styles.timeRow}>
            <View style={styles.timeBox}>
              <Text style={styles.timeLabel}>Check-in from</Text>
              <Text style={styles.timeValue}>{hotel.checkInTime}</Text>
            </View>
            <View style={styles.timeBox}>
              <Text style={styles.timeLabel}>Check-out until</Text>
              <Text style={styles.timeValue}>{hotel.checkOutTime}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Location</Text>
          <View style={styles.locationCard}>
            <MapPin color={colors.red} size={22} strokeWidth={2.2} />
            <View style={styles.locationText}>
              <Text style={styles.locationAddress}>{hotel.address}</Text>
            </View>
            <Pressable onPress={openMap} style={styles.mapButton} hitSlop={6}>
              <Navigation color={colors.red} size={16} strokeWidth={2.4} />
              <Text style={styles.mapButtonText}>Open map</Text>
            </Pressable>
          </View>

          <Text style={styles.sectionTitle}>Guest reviews</Text>
          <View style={styles.summary}>
            <Text style={styles.summaryScore}>{hotel.rating.toFixed(1)}</Text>
            <View>
              <Text style={styles.summaryLabel}>{ratingLabel(hotel.rating)}</Text>
              <Text style={styles.sub}>Based on {hotel.reviewCount} reviews</Text>
            </View>
          </View>

          {reviews.map((review) => (
            <View key={review.id} style={styles.review}>
              <View style={styles.reviewHeader}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{review.author.charAt(0)}</Text>
                </View>
                <View style={styles.reviewMeta}>
                  <Text style={styles.reviewAuthor}>{review.author}</Text>
                  <Text style={styles.reviewDate}>{review.date}</Text>
                </View>
                <Star color="#F5A623" fill="#F5A623" size={14} />
                <Text style={styles.reviewRating}>{review.rating.toFixed(1)}</Text>
              </View>
              <Text style={styles.body}>{review.comment}</Text>
            </View>
          ))}

          {hotel.reviews.length > 2 ? (
            <Pressable onPress={() => setShowAllReviews((v) => !v)} hitSlop={8}>
              <Text style={styles.link}>
                {showAllReviews ? "Show fewer reviews" : `See all ${hotel.reviews.length} reviews`}
              </Text>
            </Pressable>
          ) : null}
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom }]}>
        <View>
          <Text style={styles.price}>
            {CURRENCY}
            {hotel.pricePerNight}
          </Text>
          <Text style={styles.perNight}>per night</Text>
        </View>
        <View style={styles.buttonWrap}>
          <Button title="SELECT ROOM" onPress={selectRoom} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.white, flex: 1 },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    marginTop: -26,
    paddingHorizontal: 22,
    paddingTop: 24,
  },
  name: { color: colors.ink, fontFamily: fonts.bold, fontSize: 26, marginBottom: 8 },
  row: { alignItems: "center", flexDirection: "row", gap: 6, marginTop: 6 },
  sub: { color: colors.gray, fontFamily: fonts.regular, fontSize: 14.5 },
  ratingNumber: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 15 },
  sectionTitle: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 18,
    marginBottom: 10,
    marginTop: 26,
  },
  body: { color: "#444444", fontFamily: fonts.regular, fontSize: 14.5, lineHeight: 22 },
  link: { color: colors.red, fontFamily: fonts.semibold, fontSize: 14.5, marginTop: 8 },
  facilityGrid: { flexDirection: "row", flexWrap: "wrap", rowGap: 14 },
  facility: { alignItems: "center", flexDirection: "row", gap: 10, width: "50%" },
  facilityIcon: {
    alignItems: "center",
    backgroundColor: colors.onRed,
    borderRadius: 12,
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  facilityLabel: { color: colors.ink, fontFamily: fonts.medium, fontSize: 14, flexShrink: 1 },
  timeRow: { flexDirection: "row", gap: 12 },
  timeBox: {
    borderColor: colors.line,
    borderRadius: 12,
    borderWidth: 1.5,
    flex: 1,
    padding: 14,
  },
  timeLabel: { color: colors.gray, fontFamily: fonts.regular, fontSize: 13 },
  timeValue: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 18, marginTop: 4 },
  locationCard: {
    alignItems: "center",
    borderColor: colors.line,
    borderRadius: 12,
    borderWidth: 1.5,
    flexDirection: "row",
    gap: 10,
    padding: 14,
  },
  locationText: { flex: 1 },
  locationAddress: { color: colors.ink, fontFamily: fonts.medium, fontSize: 14 },
  mapButton: {
    alignItems: "center",
    backgroundColor: colors.onRed,
    borderRadius: 10,
    flexDirection: "row",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  mapButtonText: { color: colors.red, fontFamily: fonts.semibold, fontSize: 13 },
  summary: { alignItems: "center", flexDirection: "row", gap: 14, marginBottom: 14 },
  summaryScore: {
    backgroundColor: colors.red,
    borderRadius: 12,
    color: colors.onRed,
    fontFamily: fonts.bold,
    fontSize: 22,
    overflow: "hidden",
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  summaryLabel: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 16 },
  review: {
    borderColor: colors.line,
    borderRadius: 12,
    borderWidth: 1.5,
    marginBottom: 10,
    padding: 14,
  },
  reviewHeader: { alignItems: "center", flexDirection: "row", gap: 6, marginBottom: 8 },
  avatar: {
    alignItems: "center",
    backgroundColor: colors.onRed,
    borderRadius: 18,
    height: 36,
    justifyContent: "center",
    width: 36,
  },
  avatarText: { color: colors.red, fontFamily: fonts.bold, fontSize: 15 },
  reviewMeta: { flex: 1, marginLeft: 4 },
  reviewAuthor: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 14.5 },
  reviewDate: { color: colors.gray, fontFamily: fonts.regular, fontSize: 12.5 },
  reviewRating: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 14 },
  bottomBar: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderTopColor: colors.line,
    borderTopWidth: 1,
    bottom: 0,
    flexDirection: "row",
    left: 0,
    paddingHorizontal: 8,
    paddingTop: 12,
    position: "absolute",
    right: 0,
  },
  price: { color: colors.ink, fontFamily: fonts.bold, fontSize: 24, marginLeft: 14 },
  perNight: { color: colors.gray, fontFamily: fonts.regular, fontSize: 12.5, marginLeft: 14 },
  buttonWrap: { flex: 1 },
});