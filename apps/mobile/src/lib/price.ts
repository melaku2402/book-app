import type { Hotel, RoomType, StayPricing } from "@/types";

/** Price factor relative to a Double Room (the base price of a hotel). */
export const ROOM_MULTIPLIER: Record<RoomType, number> = {
  "Single Room": 0.75,
  "Double Room": 1,
  "Twin Room": 1,
  "Family Room": 1.6,
};

/** "$3000" — no thousands separator, exactly like the design. */
export const formatPrice = (amount: number) => `$${Math.round(amount)}`;

type StayInput = {
  nights: number;
  roomType: RoomType;
  rooms: number;
};

export function computeStay(
  hotel: Hotel,
  { nights, roomType, rooms }: StayInput,
): StayPricing {
  const roomPrice = Math.round(
    hotel.pricePerNight * ROOM_MULTIPLIER[roomType] * rooms * nights,
  );
  const taxes = Math.round(hotel.taxesPerNight * rooms * nights);

  return { nights, roomPrice, taxes, total: roomPrice + taxes };
}
