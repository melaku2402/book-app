import { differenceInCalendarDays, format } from "date-fns";

export const CHECK_IN_TIME = "03:00 PM";
export const CHECK_OUT_TIME = "12:00 PM";

/** "Tue, 15 Oct 2019" */
export const formatStayDate = (date: Date) => format(date, "EEE, d MMM yyyy");

/** "Tue, 15 Oct – Fri, 18 Oct 2019" */
export const formatStayRange = (checkIn: Date, checkOut: Date) =>
  `${format(checkIn, "EEE, d MMM")} – ${format(checkOut, "EEE, d MMM yyyy")}`;

export const nightsBetween = (checkIn: Date, checkOut: Date) =>
  Math.max(1, differenceInCalendarDays(checkOut, checkIn));
