import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import FacilityGrid from "@/components/search/FacilityGrid";
import ScreenHeader from "@/components/ScreenHeader";
import Button from "@/components/ui/Button";
import ScreenFooter from "@/components/ui/ScreenFooter";
import { useBooking } from "@/store/booking-context";
import { colors } from "@/theme";
import type { FacilityId } from "@/types";

export default function PopularFacilitiesScreen() {
  const { facilities, setFacilities } = useBooking();
  // Edit a draft; it is only applied when the user presses DONE.
  const [draft, setDraft] = useState<FacilityId[]>(facilities);

  const toggle = (id: FacilityId) =>
    setDraft((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );

  const apply = () => {
    setFacilities(draft);
    router.back();
  };

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Popular Facilities" variant="plain" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <FacilityGrid onToggle={toggle} selected={draft} />
      </ScrollView>
      <ScreenFooter>
        <Button onPress={apply} title="DONE" />
      </ScreenFooter>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.white,
    flex: 1,
  },
});
