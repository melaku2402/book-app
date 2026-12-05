import { addDays, startOfDay } from "date-fns";
import {
  createContext,
  PropsWithChildren,
  useContext,
  useMemo,
  useState,
} from "react";

export type RoomType =
  | "Single Room"
  | "Double Room"
  | "Twin Room"
  | "Family Room";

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
    }),
    [destination, checkIn, checkOut, adults, rooms, roomType],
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
