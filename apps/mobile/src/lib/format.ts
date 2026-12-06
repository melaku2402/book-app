import { DOT } from "@/theme";

export const formatGuests = (adults: number, rooms: number) =>
  `${adults} ${adults === 1 ? "Adult" : "Adults"}${DOT}${rooms} ${rooms === 1 ? "Room" : "Rooms"}`;

/** The design always writes "2 Night". */
export const formatNights = (nights: number) => `${nights} Night`;

/** "80 Bras Basah Rd, Singapore 189560" -> two lines, like the design. */
export const formatAddress = (address: string) => address.replace(", ", ",\n");
