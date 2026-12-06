import { useMemo } from "react";
import { nightsBetween } from "@/lib/date";
import { computeStay } from "@/lib/price";
import { useBooking } from "@/store/booking-context";

/** Booking state plus the values every step of the flow derives from it. */
export function useBookingFlow() {
  const booking = useBooking();
  const { checkIn, checkOut, selectedHotel, roomType, rooms } = booking;

  const nights = checkOut ? nightsBetween(checkIn, checkOut) : 0;

  const pricing = useMemo(
    () =>
      selectedHotel && checkOut
        ? computeStay(selectedHotel, { nights, roomType, rooms })
        : null,
    [selectedHotel, checkOut, nights, roomType, rooms],
  );

  return { ...booking, nights, pricing };
}
