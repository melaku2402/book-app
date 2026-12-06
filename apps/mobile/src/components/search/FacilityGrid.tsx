import {
  ConciergeBell,
  Coffee,
  Dumbbell,
  Leaf,
  type LucideIcon,
  CircleParking,
  Umbrella,
  Waves,
  Wifi,
  Wine,
} from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { cardShadow, colors, fonts } from "@/theme";
import type { FacilityId } from "@/types";

export const FACILITIES: { id: FacilityId; label: string; icon: LucideIcon }[] = [
  { id: "wifi", label: "Free Wifi", icon: Wifi },
  { id: "spa", label: "Spa", icon: Leaf },
  { id: "breakfast", label: "Breakfast", icon: Coffee },
  { id: "bar", label: "Bar", icon: Wine },
  { id: "pool", label: "Pool", icon: Waves },
  { id: "beach", label: "Beach", icon: Umbrella },
  { id: "gym", label: "Gym", icon: Dumbbell },
  { id: "parking", label: "Parking", icon: CircleParking },
  { id: "roomService", label: "Room Service", icon: ConciergeBell },
];

type FacilityGridProps = {
  selected: FacilityId[];
  onToggle: (id: FacilityId) => void;
};

export default function FacilityGrid({ selected, onToggle }: FacilityGridProps) {
  return (
    <View style={styles.grid}>
      {FACILITIES.map(({ id, label, icon: Icon }) => {
        const active = selected.includes(id);

        return (
          <View key={id} style={styles.cell}>
            <Pressable
              accessibilityLabel={label}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: active }}
              onPress={() => onToggle(id)}
              style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
            >
              <Icon
                color={active ? colors.red : "#55555A"}
                size={31}
                strokeWidth={1.8}
              />
              <Text style={styles.label}>{label}</Text>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: 12,
    marginTop: 26,
  },
  cell: {
    paddingBottom: 18,
    paddingHorizontal: 8,
    width: "33.3333%",
  },
  tile: {
    ...cardShadow,
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 14,
    height: 108,
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.8,
  },
  label: {
    color: colors.ink,
    fontFamily: fonts.medium,
    fontSize: 12.5,
    marginTop: 11,
  },
});
