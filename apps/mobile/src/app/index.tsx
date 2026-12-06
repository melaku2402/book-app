import { Redirect } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Bell, Menu } from "lucide-react-native";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import PopularHotels from "@/components/hotels/PopularHotels"; // NEW
import SearchHeroCard from "@/components/search/SearchHeroCard";
import { hasSeenOnboarding } from "@/lib/onboarding";
import { colors, fonts, useScreenInsets } from "@/theme";

// Save your sunset-pool picture as: apps/mobile/assets/images/home-bg.png
const heroSource = require("../../assets/images/home-bg.png");
const HERO_ASPECT = 1672 / 941; // picture height / picture width

function HomeContent() {
  const { width, height } = useWindowDimensions();
  const insets = useScreenInsets();

  const heroHeight = Math.round(height * 0.56);
  const imageHeight = width * HERO_ASPECT;
  const imageTop = -Math.round(imageHeight * 0.096);

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      {/* CHANGED: the page scrolls now, so popular hotels fit under the search card */}
      <ScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
      >
        <View style={[styles.hero, { height: heroHeight }]}>
          <Image
            resizeMode="cover"
            source={heroSource}
            style={[
              styles.heroImage,
              { height: imageHeight, top: imageTop, width },
            ]}
          />

          <View pointerEvents="none" style={styles.shade} />

          <View style={[styles.topBar, { marginTop: insets.top + 13 }]}>
            <Pressable
              accessibilityLabel="Open menu"
              accessibilityRole="button"
              style={styles.roundButton}
            >
              <Menu color={colors.ink} size={22} strokeWidth={2.6} />
            </Pressable>
            <Pressable
              accessibilityLabel="Notifications"
              accessibilityRole="button"
              style={styles.roundButton}
            >
              <Bell
                color={colors.ink}
                fill={colors.ink}
                size={23}
                strokeWidth={2}
              />
              <View style={styles.notificationDot} />
            </Pressable>
          </View>

          <View style={styles.copy}>
            <Text style={styles.kicker}>Find Your</Text>
            <Text style={styles.title}>Perfect Stay</Text>
            <Text style={styles.subtitle}>
              2,000+ hotels for you and{"\n"}your family
            </Text>
          </View>
        </View>

        <View style={styles.sheet}>
          <SearchHeroCard />
          <PopularHotels />
        </View>
      </ScrollView>
    </View>
  );
}

export default function HomeScreen() {
  if (!hasSeenOnboarding()) {
    return <Redirect href="/onboarding" />;
  }

  return <HomeContent />;
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.white,
    flex: 1,
  },
  hero: {
    backgroundColor: "#1B2A7A",
    overflow: "hidden",
    width: "100%",
  },
  heroImage: {
    left: 0,
    position: "absolute",
  },
  shade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(8, 12, 50, 0.16)",
  },
  topBar: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 18,
  },
  roundButton: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 25,
    height: 50,
    justifyContent: "center",
    width: 50,
  },
  notificationDot: {
    backgroundColor: colors.red,
    borderRadius: 6,
    height: 12,
    position: "absolute",
    right: 3,
    top: 2,
    width: 12,
  },
  copy: {
    paddingHorizontal: 22,
  },
  kicker: {
    color: colors.white,
    fontFamily: fonts.medium,
    fontSize: 25,
    lineHeight: 31,
    marginTop: 20,
  },
  title: {
    color: colors.white,
    fontFamily: fonts.semibold,
    fontSize: 33.5,
    lineHeight: 42,
    marginTop: 4,
  },
  subtitle: {
    color: colors.white,
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 26.5,
    marginTop: 8,
  },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -6,
    paddingBottom: 10,
  },
});