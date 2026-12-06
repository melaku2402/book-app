import { Redirect, router } from "expo-router";
import { SlidersHorizontal } from "lucide-react-native";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import HotelResultCard from "@/components/hotels/HotelResultCard";
import ScreenHeader from "@/components/ScreenHeader";
import { searchHotels } from "@/lib/api";
import { computeStay } from "@/lib/price";
import { useBookingFlow } from "@/hooks/useBookingFlow";
import { DEFAULT_FACILITIES } from "@/store/booking-context";
import { colors, fonts, useScreenInsets } from "@/theme";
import type { Hotel } from "@/types";

export default function SearchResultScreen() {
  const {
    destination,
    setDestination,
    facilities,
    setFacilities,
    checkOut,
    nights,
    roomType,
    rooms,
    favorites,
    toggleFavorite,
    resetBooking,
    setSelectedHotel,
  } = useBookingFlow();
  const insets = useScreenInsets();
  const [results, setResults] = useState<Hotel[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setResults(null);
    setFailed(false);

    searchHotels({ destination, facilities })
      .then((hotels) => !cancelled && setResults(hotels))
      .catch(() => !cancelled && setFailed(true));

    return () => {
      cancelled = true;
    };
  }, [destination, facilities]);

  const stays = useMemo(
    () =>
      new Map(
        (results ?? []).map((hotel) => [
          hotel.slug,
          computeStay(hotel, { nights, roomType, rooms }),
        ]),
      ),
    [results, nights, roomType, rooms],
  );

  // A search needs both dates: go and finish the date selection first.
  if (!checkOut) return <Redirect href="/search" />;

  const openHotel = (hotel: Hotel) => {
    resetBooking();
    setSelectedHotel(hotel);
    router.push({ pathname: "/hotels/[slug]", params: { slug: hotel.slug } });
  };

  const clearFilters = () => {
    setDestination("");
    setFacilities(DEFAULT_FACILITIES);
  };

  return (
    <View style={styles.screen}>
      <ScreenHeader
        right={
          <Pressable
            accessibilityLabel="Filter by facilities"
            accessibilityRole="button"
            hitSlop={10}
            onPress={() => router.push("/facilities")}
          >
            <SlidersHorizontal color={colors.red} size={25} strokeWidth={2.4} />
          </Pressable>
        }
        title="Search Result"
        variant="plain"
      />

      {results === null && !failed ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.red} size="large" />
        </View>
      ) : (
        <FlatList
          contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
          data={results ?? []}
          ItemSeparatorComponent={() => <View style={styles.gap} />}
          keyExtractor={(hotel) => hotel.slug}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>
                {failed ? "Something went wrong" : "No hotels found"}
              </Text>
              <Text style={styles.emptyText}>
                {failed
                  ? "Please try again in a moment."
                  : "Try another destination or fewer facilities."}
              </Text>
              <Pressable onPress={clearFilters} style={styles.emptyButton}>
                <Text style={styles.emptyButtonText}>RESET FILTERS</Text>
              </Pressable>
            </View>
          }
          ListHeaderComponent={
            results ? (
              <Text style={styles.count}>
                {results.length} {results.length === 1 ? "hotel" : "hotels"} found
              </Text>
            ) : undefined
          }
          renderItem={({ item }) => (
            <View style={styles.cardWrap}>
              <HotelResultCard
                favorite={favorites.includes(item.slug)}
                hotel={item}
                nights={nights}
                onPress={() => openHotel(item)}
                onToggleFavorite={() => toggleFavorite(item.slug)}
                total={stays.get(item.slug)?.total ?? 0}
              />
            </View>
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
  center: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  count: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 13,
    marginBottom: 14,
    paddingHorizontal: 18,
  },
  cardWrap: {
    paddingHorizontal: 15,
  },
  gap: {
    height: 18,
  },
  empty: {
    alignItems: "center",
    marginTop: 80,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 18,
  },
  emptyText: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 14,
    marginTop: 8,
    textAlign: "center",
  },
  emptyButton: {
    marginTop: 22,
    padding: 10,
  },
  emptyButtonText: {
    color: colors.red,
    fontFamily: fonts.semibold,
    fontSize: 14,
  },
});
