import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ArrowRight } from "lucide-react-native";
import { useMemo, useRef, useState } from "react";
import {
  Animated,
  FlatList,
  Image,
  ImageSourcePropType,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from "react-native-svg";
import { markOnboardingSeen } from "@/lib/onboarding";
import { colors, fonts, useScreenInsets } from "@/theme";

const blue = {
  navy: "#0B2F8F",
  main: "#0F5BE5",
  wave: "#2B6FE8",
  dotOff: "#C9D9F5",
  text: "#2B3A67",
} as const;

type Page = {
  id: string;
  title: string;
  description: string;
  image: ImageSourcePropType;
  // "hero": photo on top with a blue wave. "full": full-height artwork that has its own wave.
  kind: "hero" | "full";
  statusBar: "light" | "dark";
  background: string;
};

const PAGES: Page[] = [
  {
    id: "find",
    title: "Find Your\nPerfect Stay",
    description: "Discover and book the best hotels anywhere, anytime.",
    image: require("../../assets/images/onboarding-1.jpg"),
    kind: "hero",
    statusBar: "light",
    background: "#0B2F8F",
  },
  {
    id: "explore",
    title: "Explore\nTop Hotels",
    description: "Search, compare, and find the best options easily.",
    image: require("../../assets/images/onboarding-2.jpg"),
    kind: "full",
    statusBar: "dark",
    background: "#FFFFFF",
  },
  {
    id: "book",
    title: "Book & Enjoy",
    description: "Confirm your booking and enjoy a comfortable stay.",
    image: require("../../assets/images/onboarding-3.jpg"),
    kind: "hero",
    statusBar: "light",
    background: "#5B6BA0",
  },
];

const LAST = PAGES.length - 1;
const PARALLAX = 1.12; // images are 12% wider so they can slide without gaps
const WAVE_HEIGHT = 64;
const FULL_WAVE_END = 0.67; // where the wave in onboarding-2 ends (share of image height)
const BUTTON_HEIGHT = 64;

function Fade({
  id,
  width,
  height,
  color,
  fromOpacity,
  toOpacity,
}: {
  id: string;
  width: number;
  height: number;
  color: string;
  fromOpacity: number;
  toOpacity: number;
}) {
  return (
    <Svg width={width} height={height}>
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity={fromOpacity} />
          <Stop offset="1" stopColor={color} stopOpacity={toOpacity} />
        </LinearGradient>
      </Defs>
      <Rect width={width} height={height} fill={`url(#${id})`} />
    </Svg>
  );
}

export default function OnboardingScreen() {
  const { width, height } = useWindowDimensions();
  const insets = useScreenInsets();
  const listRef = useRef<FlatList<Page>>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const [index, setIndex] = useState(0);

  // ----- responsive sizes -----
  const titleSize = Math.round(Math.min(36, Math.max(28, width * 0.09)));
  const titleLine = Math.round(titleSize * 1.22);
  const descSize = Math.round(Math.min(18, Math.max(15.5, width * 0.044)));
  const heroHeight = Math.round(
    Math.max(height * 0.4, Math.min(height * 0.56, height - 340)),
  );
  const dotsBottom = insets.bottom + BUTTON_HEIGHT + 32;

  // size and position of the full-height image (page 2)
  const fullLayout = useMemo(() => {
    const page = PAGES.find((p) => p.kind === "full");
    if (!page) return null;
    const meta = Image.resolveAssetSource(page.image);
    const ratio = meta.height / meta.width;
    const imgW = width * PARALLAX;
    const imgH = imgW * ratio;
    // put the end of the artwork's wave just above the text
    const top = Math.min(0, heroHeight + 6 - FULL_WAVE_END * imgH);
    return { imgW, imgH, top, left: -(imgW - width) / 2 };
  }, [width, heroHeight]);

  function finish() {
    markOnboardingSeen();
    router.replace("/");
  }

  function next() {
    if (index >= LAST) {
      finish();
      return;
    }
    listRef.current?.scrollToIndex({ index: index + 1, animated: true });
  }

  const onScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    {
      useNativeDriver: false,
      listener: (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const i = Math.round(event.nativeEvent.contentOffset.x / width);
        setIndex((prev) => (prev === i ? prev : i));
      },
    },
  );

  // ----- animated button -----
  const lastRange = [(LAST - 1) * width, LAST * width];
  const buttonWidth = scrollX.interpolate({
    inputRange: lastRange,
    outputRange: [150, 200],
    extrapolate: "clamp",
  });
  const buttonColor = scrollX.interpolate({
    inputRange: lastRange,
    outputRange: [blue.navy, colors.red],
    extrapolate: "clamp",
  });

  const isLast = index === LAST;

  return (
    <View style={styles.screen}>
      <StatusBar style={PAGES[index].statusBar} />

      <Animated.FlatList
        ref={listRef as never}
        data={PAGES}
        extraData={width}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onScroll={onScroll}
        scrollEventThrottle={16}
        getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
        renderItem={({ item, index: i }) => {
          const range = [(i - 1) * width, i * width, (i + 1) * width];

          const imageShift = scrollX.interpolate({
            inputRange: range,
            outputRange: [-width * 0.12, 0, width * 0.12],
            extrapolate: "clamp",
          });
          const textShift = scrollX.interpolate({
            inputRange: range,
            outputRange: [width * 0.22, 0, -width * 0.22],
            extrapolate: "clamp",
          });
          const textOpacity = scrollX.interpolate({
            inputRange: range,
            outputRange: [0, 1, 0],
            extrapolate: "clamp",
          });

          return (
            <View style={{ width, height, backgroundColor: colors.white }}>
              {item.kind === "hero" ? (
                <View
                  style={{
                    backgroundColor: item.background,
                    height: heroHeight,
                    overflow: "hidden",
                    width,
                  }}
                >
                  <Animated.Image
                    source={item.image}
                    resizeMode="cover"
                    style={{
                      height: heroHeight,
                      left: -(width * PARALLAX - width) / 2,
                      position: "absolute",
                      transform: [{ translateX: imageShift }],
                      width: width * PARALLAX,
                    }}
                  />

                  <View pointerEvents="none" style={styles.topScrim}>
                    <Fade
                      id={`scrim-${item.id}`}
                      width={width}
                      height={120}
                      color="#000000"
                      fromOpacity={0.38}
                      toOpacity={0}
                    />
                  </View>

                  <Svg
                    width={width}
                    height={WAVE_HEIGHT}
                    viewBox="0 0 390 64"
                    preserveAspectRatio="none"
                    style={styles.wave}
                  >
                    <Path
                      d="M0 30 C90 6 200 60 390 14 L390 64 L0 64 Z"
                      fill={blue.wave}
                    />
                    <Path
                      d="M0 44 C110 18 250 70 390 30 L390 64 L0 64 Z"
                      fill={colors.white}
                    />
                  </Svg>
                </View>
              ) : fullLayout ? (
                <View style={StyleSheet.absoluteFill} pointerEvents="none">
                  <Animated.Image
                    source={item.image}
                    resizeMode="cover"
                    style={{
                      height: fullLayout.imgH,
                      left: fullLayout.left,
                      position: "absolute",
                      top: fullLayout.top,
                      transform: [{ translateX: imageShift }],
                      width: fullLayout.imgW,
                    }}
                  />
                  {/* soft fade so the bottom of the artwork melts into the white page */}
                  <View
                    style={{
                      left: 0,
                      position: "absolute",
                      top: fullLayout.top + fullLayout.imgH * 0.82,
                    }}
                  >
                    <Fade
                      id={`fade-${item.id}`}
                      width={width}
                      height={fullLayout.imgH * 0.18 + 2}
                      color="#FFFFFF"
                      fromOpacity={0}
                      toOpacity={1}
                    />
                  </View>
                </View>
              ) : null}

              <Animated.View
                style={[
                  styles.textBlock,
                  {
                    opacity: textOpacity,
                    top: heroHeight + 14,
                    transform: [{ translateX: textShift }],
                  },
                ]}
              >
                <View style={{ height: titleLine * 2, justifyContent: "flex-end" }}>
                  <Text
                    accessibilityRole="header"
                    style={[styles.title, { fontSize: titleSize, lineHeight: titleLine }]}
                  >
                    {item.title}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.description,
                    { fontSize: descSize, lineHeight: Math.round(descSize * 1.5) },
                  ]}
                >
                  {item.description}
                </Text>
              </Animated.View>
            </View>
          );
        }}
      />

      <View pointerEvents="none" style={[styles.dots, { bottom: dotsBottom }]}>
        {PAGES.map((page, i) => {
          const range = [(i - 1) * width, i * width, (i + 1) * width];
          const dotWidth = scrollX.interpolate({
            inputRange: range,
            outputRange: [10, 30, 10],
            extrapolate: "clamp",
          });
          const dotColor = scrollX.interpolate({
            inputRange: range,
            outputRange: [blue.dotOff, i === LAST ? blue.navy : blue.main, blue.dotOff],
            extrapolate: "clamp",
          });
          return (
            <Animated.View
              key={page.id}
              style={[styles.dot, { backgroundColor: dotColor, width: dotWidth }]}
            />
          );
        })}
      </View>

      <View style={[styles.controls, { bottom: insets.bottom }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Skip onboarding"
          hitSlop={14}
          onPress={finish}
        >
          <Text style={styles.skip}>Skip</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isLast ? "Get started" : "Next page"}
          onPress={next}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <Animated.View
            style={[
              styles.nextButton,
              { backgroundColor: buttonColor, width: buttonWidth },
            ]}
          >
            <Text numberOfLines={1} style={styles.nextText}>
              {isLast ? "Get Started" : "Next"}
            </Text>
            <ArrowRight color={colors.white} size={20} strokeWidth={2.6} />
          </Animated.View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.white, flex: 1 },
  topScrim: { left: 0, position: "absolute", right: 0, top: 0 },
  wave: { bottom: -1, left: 0, position: "absolute" },
  textBlock: {
    alignItems: "center",
    left: 0,
    paddingHorizontal: 30,
    position: "absolute",
    right: 0,
  },
  title: {
    color: blue.navy,
    fontFamily: fonts.bold,
    textAlign: "center",
  },
  description: {
    color: blue.text,
    fontFamily: fonts.regular,
    marginTop: 14,
    maxWidth: 360,
    textAlign: "center",
  },
  dots: {
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
    left: 0,
    position: "absolute",
    right: 0,
  },
  dot: { borderRadius: 5, height: 10 },
  controls: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    left: 0,
    paddingHorizontal: 26,
    position: "absolute",
    right: 0,
  },
  skip: { color: blue.main, fontFamily: fonts.semibold, fontSize: 19 },
  nextButton: {
    alignItems: "center",
    borderRadius: BUTTON_HEIGHT / 2,
    elevation: 4,
    flexDirection: "row",
    gap: 10,
    height: BUTTON_HEIGHT,
    justifyContent: "center",
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  pressed: { opacity: 0.85 },
  nextText: { color: colors.white, fontFamily: fonts.semibold, fontSize: 18 },
});