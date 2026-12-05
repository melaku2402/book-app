import { Stack } from "expo-router";
import { BookingProvider } from "@/store/booking-context";

export default function RootLayout() {
  return (
    <BookingProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#ffffff" },
          animation: "slide_from_right",
        }}
      />
    </BookingProvider>
  );
}
