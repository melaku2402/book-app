import { BellOff, CalendarCheck } from "lucide-react-native";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import BottomSheet from "@/components/ui/Modal";
import { formatStayRange } from "@/lib/date";
import { useBooking } from "@/store/booking-context";
import { colors, fonts } from "@/theme";

type NotificationsSheetProps = {
  visible: boolean;
  onClose: () => void;
};

export default function NotificationsSheet({
  visible,
  onClose,
}: NotificationsSheetProps) {
  const { bookings } = useBooking();

  return (
    <BottomSheet onClose={onClose} title="Notifications" visible={visible}>
      {bookings.length === 0 ? (
        <View style={styles.empty}>
          <BellOff color={colors.gray} size={34} strokeWidth={1.6} />
          <Text style={styles.emptyTitle}>No new notifications</Text>
          <Text style={styles.emptyText}>
            Booking updates will show up here.
          </Text>
        </View>
      ) : (
        <ScrollView style={styles.list}>
          {bookings.map((booking) => (
            <View key={booking.code} style={styles.item}>
              <View style={styles.iconCircle}>
                <CalendarCheck color={colors.red} size={20} strokeWidth={2} />
              </View>
              <View style={styles.itemText}>
                <Text style={styles.itemTitle}>Booking confirmed</Text>
                <Text style={styles.itemBody}>
                  {booking.hotel.name} · {formatStayRange(booking.checkIn, booking.checkOut)}
                </Text>
                <Text style={styles.itemRef}>Ref {booking.code}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  empty: {
    alignItems: "center",
    paddingBottom: 34,
    paddingTop: 10,
  },
  emptyTitle: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 16,
    marginTop: 14,
  },
  emptyText: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 13.5,
    marginTop: 6,
  },
  list: {
    maxHeight: 360,
  },
  item: {
    borderBottomColor: "#eeeeee",
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    paddingVertical: 14,
  },
  iconCircle: {
    alignItems: "center",
    backgroundColor: colors.blush,
    borderRadius: 20,
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  itemText: {
    flex: 1,
    marginLeft: 14,
  },
  itemTitle: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 14.5,
  },
  itemBody: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 3,
  },
  itemRef: {
    color: colors.gray,
    fontFamily: fonts.medium,
    fontSize: 12,
    marginTop: 4,
  },
});