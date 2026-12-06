import {
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
  Outfit_700Bold,
  useFonts,
} from "@expo-google-fonts/outfit";
import { Stack } from "expo-router";
import { AuthProvider } from "@/store/auth-context";
import { BookingProvider } from "@/store/booking-context";

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Outfit_400Regular,
    Outfit_500Medium,
    Outfit_600SemiBold,
    Outfit_700Bold,
  });

  // Wait for the Outfit font so no screen flashes with the system font.
  if (!fontsLoaded && !fontError) return null;

  return (
    <AuthProvider>
      <BookingProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: "#ffffff" },
            animation: "slide_from_right",
          }}
        >
          <Stack.Screen
            name="confirmation/[bookingCode]"
            options={{ gestureEnabled: false }}
          />
        </Stack>
      </BookingProvider>
    </AuthProvider>
  );
}