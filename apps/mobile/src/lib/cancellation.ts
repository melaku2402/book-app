import { parseISO, setHours, startOfDay } from "date-fns";

// Policy shown to the customer. Change these two numbers to change the policy.
export const FREE_CANCEL_HOURS = 24; // free until 24 hours before check-in
const CHECK_IN_HOUR = 14; // check-in starts at 14:00

export type CancelInfo = {
  canCancel: boolean; // false once check-in time has passed
  isFree: boolean;
  fee: number; // charged amount (first night) when not free
  refund: number;
  deadline: Date | null; // last moment for free cancellation
};

export function getCancelInfo(
  checkInIso: string,
  total: number,
  nights: number,
  now: Date = new Date(),
): CancelInfo {
  const day = parseISO(checkInIso);
  if (Number.isNaN(day.getTime())) {
    return { canCancel: true, isFree: true, fee: 0, refund: total, deadline: null };
  }

  const checkIn = setHours(startOfDay(day), CHECK_IN_HOUR);
  const deadline = new Date(checkIn.getTime() - FREE_CANCEL_HOURS * 3600 * 1000);

  if (now.getTime() >= checkIn.getTime()) {
    return { canCancel: false, isFree: false, fee: total, refund: 0, deadline };
  }

  const isFree = now.getTime() < deadline.getTime();
  const fee = isFree ? 0 : Math.round((total / Math.max(1, nights)) * 100) / 100;
  return { canCancel: true, isFree, fee, refund: Math.max(0, total - fee), deadline };
}