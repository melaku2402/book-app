import { useLocalSearchParams } from "expo-router";
import ScreenPlaceholder from "@/components/ScreenPlaceholder";

export default function BookingConfirmationScreen() {
  const { bookingCode } = useLocalSearchParams<{ bookingCode: string }>();

  return (
    <ScreenPlaceholder
      title="Booking confirmed"
      detail={bookingCode ? `Booking reference: ${bookingCode}` : undefined}
    />
  );
}
