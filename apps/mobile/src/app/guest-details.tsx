import { Redirect, router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";
import GuestDetailsForm, {
  emptyGuest,
  validateGuest,
  type GuestErrors,
} from "@/components/booking/GuestDetailsForm";
import ScreenHeader from "@/components/ScreenHeader";
import Button from "@/components/ui/Button";
import ScreenFooter from "@/components/ui/ScreenFooter";
import { useAuth } from "@/store/auth-context";
import { useBooking } from "@/store/booking-context";
import { colors } from "@/theme";
import type { GuestDetails } from "@/types";

export default function GuestDetailsScreen() {
  const { selectedHotel, checkOut, guest, setGuest } = useBooking();
  const { user } = useAuth();
  const [values, setValues] = useState<GuestDetails>(
    guest ?? {
      ...emptyGuest,
      fullName: user?.fullName ?? "",
      email: user?.email ?? "",
    },
  );
  const [errors, setErrors] = useState<GuestErrors>({});

  if (!selectedHotel || !checkOut) return <Redirect href="/" />;
  if (!user) {
    return (
      <Redirect
        href={{ pathname: "/login", params: { redirect: "/guest-details" } }}
      />
    );
  }

  const update = (patch: Partial<GuestDetails>) => {
    setValues((current) => ({ ...current, ...patch }));
    // Clear the error of every field the user just edited.
    setErrors((current) => {
      const next = { ...current };
      (Object.keys(patch) as (keyof GuestDetails)[]).forEach((key) => delete next[key]);
      return next;
    });
  };

  const onContinue = () => {
    const found = validateGuest(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setGuest({
      ...values,
      fullName: values.fullName.trim(),
      email: values.email.trim(),
    });
    router.push("/checkout");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.screen}
    >
      <ScreenHeader title="Guest Details" tone="red" variant="plain" />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <GuestDetailsForm errors={errors} onChange={update} value={values} />
      </ScrollView>
      <ScreenFooter>
        <Button onPress={onContinue} title="CONTINUE" />
      </ScreenFooter>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.white,
    flex: 1,
  },
  content: {
    paddingBottom: 16,
    paddingHorizontal: 20,
    paddingTop: 4,
  },
});