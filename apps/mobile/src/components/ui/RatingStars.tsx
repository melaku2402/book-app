import { Star } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { colors, fonts } from "@/theme";

type RatingStarsProps = {
  rating: number;
  reviews?: number;
  size?: number;
  textSize?: number;
};

const EMPTY = "#DADADA";

export default function RatingStars({
  rating,
  reviews,
  size = 13,
  textSize = 12,
}: RatingStarsProps) {
  return (
    <View style={styles.row}>
      {[0, 1, 2, 3, 4].map((index) => {
        const filled = Math.min(1, Math.max(0, rating - index));

        return (
          <View key={index} style={{ height: size, marginRight: 2, width: size }}>
            <Star color={EMPTY} fill={EMPTY} size={size} strokeWidth={1.5} />
            {filled > 0 && (
              <View
                style={{
                  height: size,
                  left: 0,
                  overflow: "hidden",
                  position: "absolute",
                  top: 0,
                  width: size * filled,
                }}
              >
                <Star
                  color={colors.star}
                  fill={colors.star}
                  size={size}
                  strokeWidth={1.5}
                />
              </View>
            )}
          </View>
        );
      })}
      <Text style={[styles.rating, { fontSize: textSize }]}>
        {rating.toFixed(1)}
      </Text>
      {reviews !== undefined && (
        <Text style={[styles.reviews, { fontSize: textSize }]}>
          {" "}
          ({reviews})
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    flexDirection: "row",
  },
  rating: {
    color: colors.ink,
    fontFamily: fonts.medium,
    marginLeft: 4,
  },
  reviews: {
    color: colors.gray,
    fontFamily: fonts.regular,
  },
});
