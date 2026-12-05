import { router } from "expo-router";
import { Check } from "lucide-react-native";
import type { ComponentType } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import {
  DoubleBedIcon,
  FamilyRoomIcon,
  SingleBedIcon,
  TwinBedIcon,
} from "@/components/icons/DesignIcons";
import ScreenHeader from "@/components/ScreenHeader";
import Button from "@/components/ui/Button";
import { useBooking, type RoomType } from "@/store/booking-context";
import { colors, DOT, fonts, useScreenInsets } from "@/theme";

const roomTypes: {
  name: RoomType;
  details: string;
  icon: ComponentType<{ color?: string; size?: number }>;
}[] = [
  { name: "Single Room", details: `1 Guest${DOT}1 Bed`, icon: SingleBedIcon },
  { name: "Double Room", details: `2 Guest${DOT}1 Bed`, icon: DoubleBedIcon },
  { name: "Twin Room", details: `2 Guest${DOT}2 Bed`, icon: TwinBedIcon },
  { name: "Family Room", details: `4 Guest${DOT}2 Bed`, icon: FamilyRoomIcon },
];

export default function RoomTypeSelector() {
  const { roomType, setRoomType } = useBooking();
  const insets = useScreenInsets();

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Room Type" />

      <View style={styles.roomList}>
        {roomTypes.map(({ name, details, icon: RoomIcon }) => {
          const selected = roomType === name;

          return (
            <Pressable
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              key={name}
              onPress={() => setRoomType(name)}
              style={({ pressed }) => [
                styles.roomCard,
                selected && styles.selectedRoomCard,
                pressed && styles.roomCardPressed,
              ]}
            >
              <View style={styles.iconBox}>
                <RoomIcon
                  color={selected ? "#FFD3CE" : "#111111"}
                  size={54}
                />
              </View>
              <View style={styles.roomText}>
                <Text
                  style={[
                    styles.roomName,
                    selected && styles.selectedRoomName,
                  ]}
                >
                  {name}
                </Text>
                <Text
                  style={[
                    styles.roomDetails,
                    selected && styles.selectedRoomDetails,
                  ]}
                >
                  {details}
                </Text>
              </View>
              <View style={[styles.radio, selected && styles.selectedRadio]}>
                {selected && (
                  <Check color={colors.red} size={16} strokeWidth={3.4} />
                )}
              </View>
            </Pressable>
          );
        })}
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 9 }]}>
        <Button onPress={() => router.dismissTo("/")} title="DONE" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.white,
    flex: 1,
  },
  roomList: {
    gap: 17.5,
    marginTop: 27.5,
    paddingHorizontal: 15,
  },
  roomCard: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 12,
    elevation: 2,
    flexDirection: "row",
    height: 112,
    paddingBottom: 6,
    paddingLeft: 28,
    paddingRight: 24,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
  },
  selectedRoomCard: {
    backgroundColor: colors.red,
    elevation: 4,
    shadowColor: colors.red,
    shadowOpacity: 0.25,
  },
  roomCardPressed: {
    opacity: 0.87,
  },
  iconBox: {
    alignItems: "center",
    justifyContent: "center",
    width: 54,
  },
  roomText: {
    flex: 1,
    marginLeft: 29,
  },
  roomName: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 13.5,
    lineHeight: 20,
  },
  selectedRoomName: {
    color: colors.onRed,
  },
  roomDetails: {
    color: colors.gray,
    fontFamily: fonts.regular,
    fontSize: 13.5,
    lineHeight: 18,
    marginTop: 5,
  },
  selectedRoomDetails: {
    color: "#FFD3CE",
  },
  radio: {
    alignItems: "center",
    borderColor: "#BDBDBD",
    borderRadius: 13,
    borderWidth: 1.5,
    height: 26,
    justifyContent: "center",
    width: 26,
  },
  selectedRadio: {
    backgroundColor: colors.white,
    borderColor: colors.white,
  },
  footer: {
    flex: 1,
    justifyContent: "flex-end",
  },
});