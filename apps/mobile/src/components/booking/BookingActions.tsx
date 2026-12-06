import { router } from "expo-router";
import { StyleSheet, Text, Pressable, View } from "react-native";
import { getCancelInfo } from "@/lib/cancellation";
import { useAppLocal } from "@/store/app-local";
import { colors, fonts } from "@/theme";

type Props = {
  code: string;
  hotelName: string;
  checkIn: string; // ISO date, e.g. checkIn.toISOString()
  checkOut: string; // ISO date
  total: number;
  nights: number;
};

// Put this under each booking card in My Bookings.
export default function BookingActions({
  code,
  hotelName,
  checkIn,
  checkOut,
  total,
  nights,
}: Props) {
  const { cancelled } = useAppLocal();

  if (cancelled[code]) {
    return (
      <View style={styles.badge}>
        <Text style={styles.badgeText}>Cancelled</Text>
      </View>
    );
  }

  if (!getCancelInfo(checkIn, total, nights).canCancel) return null;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Cancel booking at ${hotelName}`}
      onPress={() =>
        router.push({
          pathname: "/cancel-booking/[code]",
          params: {
            code,
            hotel: hotelName,
            checkIn,
            checkOut,
            total: String(total),
            nights: String(nights),
          },
        })
      }
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text style={styles.buttonText}>Cancel booking</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    alignSelf: "flex-start",
    borderColor: colors.red,
    borderRadius: 10,
    borderWidth: 1.5,
    marginTop: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  pressed: { opacity: 0.7 },
  buttonText: { color: colors.red, fontFamily: fonts.semibold, fontSize: 13.5 },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#F1F1F2",
    borderRadius: 10,
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeText: { color: colors.gray, fontFamily: fonts.semibold, fontSize: 13 },
});