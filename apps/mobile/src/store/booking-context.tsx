import { addDays, startOfDay } from "date-fns";
import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type {
  ConfirmedBooking,
  FacilityId,
  GuestDetails,
  Hotel,
  PaymentMethodId,
  RoomType,
} from "@/types";

export type { RoomType };

export const DEFAULT_FACILITIES: FacilityId[] = [
  "wifi",
  "spa",
  "breakfast",
  "pool",
  "parking",
  "roomService",
];

type BookingContextValue = {
  destination: string;
  setDestination: (destination: string) => void;
  checkIn: Date;
  setCheckIn: (date: Date) => void;
  checkOut: Date | null;
  setCheckOut: (date: Date | null) => void;
  adults: number;
  setAdults: (count: number) => void;
  rooms: number;
  setRooms: (count: number) => void;
  roomType: RoomType;
  setRoomType: (roomType: RoomType) => void;
  facilities: FacilityId[];
  setFacilities: (facilities: FacilityId[]) => void;
  favorites: string[];
  toggleFavorite: (slug: string) => void;
  selectedHotel: Hotel | null;
  setSelectedHotel: (hotel: Hotel | null) => void;
  guest: GuestDetails | null;
  setGuest: (guest: GuestDetails | null) => void;
  paymentMethod: PaymentMethodId;
  setPaymentMethod: (method: PaymentMethodId) => void;
  /** The booking currently shown on the confirmation / details screens. */
  confirmedBooking: ConfirmedBooking | null;
  /** Setting a booking also records it in `bookings` (once per code). */
  setConfirmedBooking: (booking: ConfirmedBooking | null) => void;
  /** Every booking made in this session, newest first. */
  bookings: ConfirmedBooking[];
  /** Clears everything that belongs to one finished/abandoned booking. */
  resetBooking: () => void;
  /** Log out: forget this account's bookings, favorites and booking in progress. */
  clearAccountData: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: PropsWithChildren) {
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState(() =>
    addDays(startOfDay(new Date()), 7),
  );
  const [checkOut, setCheckOut] = useState<Date | null>(() =>
    addDays(startOfDay(new Date()), 10),
  );
  const [adults, setAdults] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [roomType, setRoomType] = useState<RoomType>("Double Room");
  const [facilities, setFacilities] = useState<FacilityId[]>(DEFAULT_FACILITIES);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [guest, setGuest] = useState<GuestDetails | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("card");
  const [confirmedBooking, setConfirmedBookingState] =
    useState<ConfirmedBooking | null>(null);
  const [bookings, setBookings] = useState<ConfirmedBooking[]>([]);

  const setConfirmedBooking = useCallback((booking: ConfirmedBooking | null) => {
    setConfirmedBookingState(booking);
    if (!booking) return;

    setBookings((current) =>
      current.some((item) => item.code === booking.code)
        ? current
        : [booking, ...current],
    );
  }, []);

  const toggleFavorite = useCallback((slug: string) => {
    setFavorites((current) =>
      current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug],
    );
  }, []);

  const resetBooking = useCallback(() => {
    setSelectedHotel(null);
    setGuest(null);
    setPaymentMethod("card");
    setConfirmedBookingState(null);
  }, []);

  const clearAccountData = useCallback(() => {
    setBookings([]);
    setFavorites([]);
    setSelectedHotel(null);
    setGuest(null);
    setPaymentMethod("card");
    setConfirmedBookingState(null);
  }, []);

  const value = useMemo(
    () => ({
      destination,
      setDestination,
      checkIn,
      setCheckIn,
      checkOut,
      setCheckOut,
      adults,
      setAdults,
      rooms,
      setRooms,
      roomType,
      setRoomType,
      facilities,
      setFacilities,
      favorites,
      toggleFavorite,
      selectedHotel,
      setSelectedHotel,
      guest,
      setGuest,
      paymentMethod,
      setPaymentMethod,
      confirmedBooking,
      setConfirmedBooking,
      bookings,
      resetBooking,
      clearAccountData,
    }),
    [
      destination,
      checkIn,
      checkOut,
      adults,
      rooms,
      roomType,
      facilities,
      favorites,
      toggleFavorite,
      selectedHotel,
      guest,
      paymentMethod,
      confirmedBooking,
      setConfirmedBooking,
      bookings,
      resetBooking,
      clearAccountData,
    ],
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);

  if (!context) {
    throw new Error("useBooking must be used within a BookingProvider");
  }

  return context;
}