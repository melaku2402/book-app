import { router } from "expo-router";
import { Heart } from "lucide-react-native";
import { FlatList, StyleSheet, View } from "react-native";
import HotelResultCard from "@/components/hotels/HotelResultCard";
import ScreenHeader from "@/components/ScreenHeader";
import EmptyState from "@/components/ui/EmptyState";
import { useBookingFlow } from "@/hooks/useBookingFlow";
import { hotels } from "@/lib/hotels-data";
import { computeStay } from "@/lib/price";
import { colors, useScreenInsets } from "@/theme";
import type { Hotel } from "@/types";

export default function FavoritesScreen() {
  const {
    favorites,
    toggleFavorite,
    nights,
    roomType,
    rooms,
    resetBooking,
    setSelectedHotel,
  } = useBookingFlow();
  const insets = useScreenInsets();

  const saved = hotels.filter((hotel) => favorites.includes(hotel.slug));
  const stayNights = nights || 1;

  const openHotel = (hotel: Hotel) => {
    resetBooking();
    setSelectedHotel(hotel);
    router.push({ pathname: "/hotels/[slug]", params: { slug: hotel.slug } });
  };

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Favorites" variant="plain" />

      {saved.length === 0 ? (
        <EmptyState
          buttonTitle="FIND HOTELS"
          icon={Heart}
          onPress={() => router.replace("/results")}
          text="Tap the heart on a hotel to save it here."
          title="No favorites yet"
        />
      ) : (
        <FlatList
          contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
          data={saved}
          ItemSeparatorComponent={() => <View style={styles.gap} />}
          keyExtractor={(hotel) => hotel.slug}
          renderItem={({ item }) => (
            <View style={styles.cardWrap}>
              <HotelResultCard
                favorite
                hotel={item}
                nights={stayNights}
                onPress={() => openHotel(item)}
                onToggleFavorite={() => toggleFavorite(item.slug)}
                total={
                  computeStay(item, { nights: stayNights, roomType, rooms }).total
                }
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
  cardWrap: {
    paddingHorizontal: 15,
  },
  gap: {
    height: 18,
  },
});