import { router } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import { useState } from "react";
import {
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import type { HotelPhoto } from "@/lib/hotel-details";
import { colors, fonts, useScreenInsets } from "@/theme";

const HEIGHT = 330;

export default function HotelGallery({ photos }: { photos: HotelPhoto[] }) {
  const { width } = useWindowDimensions();
  const insets = useScreenInsets();
  const [index, setIndex] = useState(0);

  function onScrollEnd(event: NativeSyntheticEvent<NativeScrollEvent>) {
    setIndex(Math.round(event.nativeEvent.contentOffset.x / width));
  }

  return (
    <View style={{ height: HEIGHT }}>
      <FlatList
        data={photos}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={onScrollEnd}
        getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
        renderItem={({ item }) => (
          <Image
            source={item.source}
            style={{ width, height: HEIGHT }}
            resizeMode="cover"
            accessibilityLabel={item.caption}
          />
        )}
      />

      <Pressable
        accessibilityLabel="Go back"
        accessibilityRole="button"
        hitSlop={8}
        onPress={() => router.back()}
        style={[styles.back, { top: insets.top - 30 }]}
      >
        <ChevronLeft color={colors.ink} size={26} strokeWidth={2.4} />
      </Pressable>

      <View style={styles.pill}>
        <Text style={styles.pillText}>
          {photos[index]?.caption}  ·  {index + 1}/{photos.length}
        </Text>
      </View>

      <View style={styles.dots}>
        {photos.map((photo, i) => (
          <View key={photo.id} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  back: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 26,
    elevation: 2,
    height: 52,
    justifyContent: "center",
    left: 15,
    position: "absolute",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    width: 52,
  },
  pill: {
    backgroundColor: "rgba(0,0,0,0.55)",
    borderRadius: 14,
    bottom: 38,
    paddingHorizontal: 12,
    paddingVertical: 6,
    position: "absolute",
    right: 16,
  },
  pillText: { color: colors.white, fontFamily: fonts.medium, fontSize: 12.5 },
  dots: {
    alignItems: "center",
    bottom: 38,
    flexDirection: "row",
    gap: 6,
    left: 20,
    position: "absolute",
  },
  dot: {
    backgroundColor: "rgba(255,255,255,0.6)",
    borderRadius: 4,
    height: 8,
    width: 8,
  },
  dotActive: { backgroundColor: colors.white, width: 20 },
});