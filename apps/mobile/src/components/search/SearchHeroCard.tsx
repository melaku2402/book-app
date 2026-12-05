import { format } from "date-fns";
import { router } from "expo-router";
import { ChevronRight, Search } from "lucide-react-native";
import { useState, type ReactNode } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  CalendarFilledIcon,
  PersonFilledIcon,
  PinFilledIcon,
} from "@/components/icons/DesignIcons";
import { useBooking } from "@/store/booking-context";
import { colors, DOT, fonts } from "@/theme";

type SearchRowProps = {
  icon: ReactNode;
  label: string;
  value: string;
  muted?: boolean;
  last?: boolean;
  onPress: () => void;
};

function SearchRow({ icon, label, value, muted, last, onPress }: SearchRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={styles.row}
    >
      <View style={styles.iconTile}>{icon}</View>
      <View style={styles.rowText}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text
          numberOfLines={1}
          style={[styles.rowValue, !muted && styles.rowValueFilled]}
        >
          {value}
        </Text>
      </View>
      <ChevronRight color={colors.chevron} size={19} strokeWidth={2} />
      {!last && <View style={styles.rowDivider} />}
    </Pressable>
  );
}

export default function SearchHeroCard() {
  const {
    destination,
    setDestination,
    checkIn,
    checkOut,
    adults,
    setAdults,
    rooms,
    setRooms,
  } = useBooking();
  const [destinationModalVisible, setDestinationModalVisible] = useState(false);
  const [guestModalVisible, setGuestModalVisible] = useState(false);
  const [destinationDraft, setDestinationDraft] = useState(destination);
  const [adultsDraft, setAdultsDraft] = useState(adults);
  const [roomsDraft, setRoomsDraft] = useState(rooms);

  const dateValue = checkOut
    ? `${format(checkIn, "d MMM")}${DOT}${format(checkOut, "d MMM, yyyy")}`
    : `${format(checkIn, "d MMM, yyyy")}${DOT}Select check-out`;

  const openDestination = () => {
    setDestinationDraft(destination);
    setDestinationModalVisible(true);
  };

  const openGuests = () => {
    setAdultsDraft(adults);
    setRoomsDraft(rooms);
    setGuestModalVisible(true);
  };

  const saveGuests = () => {
    setAdults(adultsDraft);
    setRooms(roomsDraft);
    setGuestModalVisible(false);
  };

  return (
    <>
      <View style={styles.card}>
        <SearchRow
          icon={<PinFilledIcon size={27} />}
          label="Destination"
          muted={!destination}
          value={destination || "Enter your destination"}
          onPress={openDestination}
        />
        <SearchRow
          icon={<CalendarFilledIcon size={26} />}
          label="Check-in - Check-out"
          value={dateValue}
          onPress={() => router.push("/search")}
        />
        <SearchRow
          icon={<PersonFilledIcon size={26} />}
          label="Guests & Rooms"
          last
          value={`${adults} ${adults === 1 ? "Adult" : "Adults"}${DOT}${rooms} ${rooms === 1 ? "Room" : "Rooms"}`}
          onPress={openGuests}
        />
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => router.push("/search")}
        style={({ pressed }) => [
          styles.searchButton,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.searchButtonText}>SEARCH HOTELS</Text>
        <View pointerEvents="none" style={styles.searchIcon}>
          <Search color="#FFD0C4" size={22} strokeWidth={2.4} />
        </View>
      </Pressable>

      <Modal
        animationType="slide"
        onRequestClose={() => setDestinationModalVisible(false)}
        transparent
        visible={destinationModalVisible}
      >
        <View style={styles.modalRoot}>
          <Pressable
            accessibilityLabel="Close destination dialog"
            onPress={() => setDestinationModalVisible(false)}
            style={styles.modalBackdrop}
          />
          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Where are you going?</Text>
            <TextInput
              autoFocus
              onChangeText={setDestinationDraft}
              onSubmitEditing={() => {
                setDestination(destinationDraft.trim());
                setDestinationModalVisible(false);
              }}
              placeholder="City, hotel, or landmark"
              placeholderTextColor="#9a9a9a"
              returnKeyType="done"
              style={styles.destinationInput}
              value={destinationDraft}
            />
            <Pressable
              onPress={() => {
                setDestination(destinationDraft.trim());
                setDestinationModalVisible(false);
              }}
              style={styles.sheetButton}
            >
              <Text style={styles.sheetButtonText}>DONE</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        onRequestClose={() => setGuestModalVisible(false)}
        transparent
        visible={guestModalVisible}
      >
        <View style={styles.modalRoot}>
          <Pressable
            accessibilityLabel="Close guest dialog"
            onPress={() => setGuestModalVisible(false)}
            style={styles.modalBackdrop}
          />
          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Guests & Rooms</Text>
            <CountRow
              count={adultsDraft}
              label="Adults"
              onChange={setAdultsDraft}
              minimum={1}
            />
            <CountRow
              count={roomsDraft}
              label="Rooms"
              onChange={setRoomsDraft}
              minimum={1}
            />
            <Pressable onPress={saveGuests} style={styles.sheetButton}>
              <Text style={styles.sheetButtonText}>DONE</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}

type CountRowProps = {
  count: number;
  label: string;
  minimum: number;
  onChange: (count: number) => void;
};

function CountRow({ count, label, minimum, onChange }: CountRowProps) {
  return (
    <View style={styles.countRow}>
      <Text style={styles.countLabel}>{label}</Text>
      <View style={styles.counter}>
        <Pressable
          accessibilityLabel={`Decrease ${label.toLowerCase()}`}
          accessibilityRole="button"
          disabled={count <= minimum}
          onPress={() => onChange(count - 1)}
          style={[styles.counterButton, count <= minimum && styles.disabled]}
        >
          <Text style={styles.counterSymbol}>−</Text>
        </Pressable>
        <Text style={styles.countValue}>{count}</Text>
        <Pressable
          accessibilityLabel={`Increase ${label.toLowerCase()}`}
          accessibilityRole="button"
          onPress={() => onChange(count + 1)}
          style={styles.counterButton}
        >
          <Text style={styles.counterSymbol}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    elevation: 6,
    marginHorizontal: 13,
    marginTop: -38,
    paddingBottom: 12,
    paddingHorizontal: 24,
    paddingTop: 19,
    shadowColor: "#1A2340",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 16,
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    height: 85,
  },
  iconTile: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 14,
    height: 52,
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.035,
    shadowRadius: 6,
    width: 52,
  },
  rowText: {
    flex: 1,
    marginLeft: 18,
    marginRight: 8,
  },
  rowLabel: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 13.5,
    lineHeight: 18,
  },
  rowValue: {
    color: colors.gray,
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 7,
  },
  rowValueFilled: {
    color: "#6F6F72",
  },
  rowDivider: {
    backgroundColor: "#F4F4F4",
    bottom: 0,
    height: 1,
    left: 70,
    position: "absolute",
    right: 0,
  },
  searchButton: {
    alignItems: "center",
    backgroundColor: colors.red,
    borderRadius: 11,
    elevation: 3,
    flexDirection: "row",
    height: 63,
    justifyContent: "center",
    marginHorizontal: 30,
    marginTop: 10,
    shadowColor: colors.red,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
  },
  searchButtonText: {
    color: colors.onRed,
    flex: 1,
    fontFamily: fonts.semibold,
    fontSize: 17.5,
    paddingRight: 27,
    textAlign: "center",
  },
  searchIcon: {
    position: "absolute",
    right: 16,
  },
  buttonPressed: {
    opacity: 0.84,
  },
  modalRoot: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(10, 15, 25, 0.42)",
  },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 34,
    paddingHorizontal: 22,
    paddingTop: 12,
  },
  sheetHandle: {
    alignSelf: "center",
    backgroundColor: "#d8d8d8",
    borderRadius: 3,
    height: 5,
    marginBottom: 20,
    width: 42,
  },
  sheetTitle: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 20,
    marginBottom: 18,
  },
  destinationInput: {
    borderColor: "#e5e5e5",
    borderRadius: 12,
    borderWidth: 1,
    color: colors.ink,
    fontFamily: fonts.regular,
    fontSize: 15,
    height: 52,
    paddingHorizontal: 15,
  },
  sheetButton: {
    alignItems: "center",
    backgroundColor: colors.red,
    borderRadius: 11,
    height: 56,
    justifyContent: "center",
    marginTop: 24,
  },
  sheetButtonText: {
    color: colors.onRed,
    fontFamily: fonts.semibold,
    fontSize: 16.5,
  },
  countRow: {
    alignItems: "center",
    borderBottomColor: "#eeeeee",
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 62,
  },
  countLabel: {
    color: colors.ink,
    fontFamily: fonts.medium,
    fontSize: 16,
  },
  counter: {
    alignItems: "center",
    flexDirection: "row",
    gap: 18,
  },
  counterButton: {
    alignItems: "center",
    borderColor: "#dddddd",
    borderRadius: 16,
    borderWidth: 1,
    height: 32,
    justifyContent: "center",
    width: 32,
  },
  counterSymbol: {
    color: colors.red,
    fontFamily: fonts.regular,
    fontSize: 20,
    lineHeight: 23,
  },
  countValue: {
    color: colors.ink,
    fontFamily: fonts.medium,
    fontSize: 16,
    minWidth: 14,
    textAlign: "center",
  },
  disabled: {
    opacity: 0.35,
  },
});