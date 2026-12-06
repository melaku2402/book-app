import {
  addDays,
  addMonths,
  eachDayOfInterval,
  format,
  getDay,
  getDaysInMonth,
  isAfter,
  isBefore,
  isSameDay,
  isSameMonth,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { router } from "expo-router";
import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { CalendarEditIcon } from "@/components/icons/DesignIcons";
import ScreenHeader from "@/components/ScreenHeader";
import Button from "@/components/ui/Button";
import { useBooking } from "@/store/booking-context";
import { colors, fonts, useScreenInsets } from "@/theme";

const weekDays = ["S", "M", "T", "W", "T", "F", "S"];

export default function DateSelectionScreen() {
  const { checkIn, setCheckIn, checkOut, setCheckOut } = useBooking();
  const insets = useScreenInsets();
  const [visibleMonth, setVisibleMonth] = useState(() =>
    startOfMonth(checkIn),
  );
  const today = startOfDay(new Date());

  // Only as many week rows as the month needs (5 for Oct 2019, like the design).
  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(visibleMonth);
    const gridStart = startOfWeek(monthStart, { weekStartsOn: 0 });
    const weeks = Math.ceil(
      (getDay(monthStart) + getDaysInMonth(monthStart)) / 7,
    );
    return eachDayOfInterval({
      start: gridStart,
      end: addDays(gridStart, weeks * 7 - 1),
    });
  }, [visibleMonth.getTime()]);

  const selectDate = (date: Date) => {
    // Second tap: the same day (1 day) or any later day (2, 3, 4... days)
    // becomes the check-out.
    if (checkOut === null && !isBefore(date, checkIn)) {
      setCheckOut(date);
      return;
    }

    // Any other tap starts a new range from that day.
    setCheckIn(date);
    setCheckOut(null);
  };

  const isSelected = (date: Date) =>
    isSameDay(date, checkIn) || (checkOut !== null && isSameDay(date, checkOut));

  const isInRange = (date: Date) =>
    checkOut !== null && isAfter(date, checkIn) && isBefore(date, checkOut);

  const previousMonth = startOfMonth(addMonths(visibleMonth, -1));
  const previousDisabled = isBefore(previousMonth, startOfMonth(today));

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Select Date" />

      <View style={styles.monthHeader}>
        <Pressable
          accessibilityLabel="Previous month"
          accessibilityRole="button"
          disabled={previousDisabled}
          onPress={() => setVisibleMonth(previousMonth)}
          style={styles.monthArrow}
        >
          <ChevronLeft
            color={previousDisabled ? "#DDB9BE" : colors.crimson}
            size={22}
            strokeWidth={2.6}
          />
        </Pressable>
        <Text style={styles.monthTitle}>
          {format(visibleMonth, "MMMM yyyy")}
        </Text>
        <Pressable
          accessibilityLabel="Next month"
          accessibilityRole="button"
          onPress={() => setVisibleMonth(addMonths(visibleMonth, 1))}
          style={styles.monthArrow}
        >
          <ChevronRight color={colors.crimson} size={22} strokeWidth={2.6} />
        </Pressable>
      </View>

      <View style={styles.weekHeader}>
        {weekDays.map((day, index) => (
          <Text key={`${day}-${index}`} style={styles.weekDay}>
            {day}
          </Text>
        ))}
      </View>

      <View style={styles.calendar}>
        {calendarDays.map((date) => {
          const disabled = isBefore(date, today);
          const selected = isSelected(date);
          const inRange = isInRange(date);
          // A one-day stay is a single circle: no pink band around it.
          const singleDay = checkOut !== null && isSameDay(checkIn, checkOut);
          const isStart =
            checkOut !== null && !singleDay && isSameDay(date, checkIn);
          const isEnd =
            checkOut !== null && !singleDay && isSameDay(date, checkOut);
          const inVisibleMonth = isSameMonth(date, visibleMonth);

          return (
            <Pressable
              accessibilityLabel={format(date, "EEEE, d MMMM yyyy")}
              accessibilityRole="button"
              accessibilityState={{ disabled, selected }}
              disabled={disabled}
              key={date.toISOString()}
              onPress={() => selectDate(date)}
              style={styles.dayCell}
            >
              {inRange && <View style={styles.bandFull} />}
              {isStart && <View style={styles.bandRight} />}
              {isEnd && <View style={styles.bandLeft} />}
              <View
                style={[
                  styles.dayCircle,
                  selected && styles.selectedDayCircle,
                ]}
              >
                <Text
                  style={[
                    styles.dayText,
                    !inVisibleMonth && styles.outsideMonthText,
                    disabled && styles.disabledDayText,
                    selected && styles.selectedDayText,
                  ]}
                >
                  {format(date, "d")}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 9 }]}>
        <View style={styles.dateSummaries}>
          <DateSummary date={checkIn} label="Check-in" />
          <DateSummary date={checkOut} label="Check-out" />
        </View>
        <Button
          disabled={!checkOut}
          onPress={() => router.push("/room-type")}
          title="DONE"
        />
      </View>
    </View>
  );
}

type DateSummaryProps = {
  date: Date | null;
  label: string;
};

function DateSummary({ date, label }: DateSummaryProps) {
  return (
    <View style={styles.dateSummary}>
      <CalendarEditIcon size={23} />
      <View style={styles.dateSummaryText}>
        <Text style={styles.dateLabel}>{label}</Text>
        <Text numberOfLines={1} style={styles.dateValue}>
          {date ? format(date, "EEE, d MMM yyyy") : "Select date"}
        </Text>
      </View>
    </View>
  );
}

const DAY_HEIGHT = 54;
const CIRCLE = 38;

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.white,
    flex: 1,
  },
  monthHeader: {
    alignItems: "center",
    flexDirection: "row",
    height: 48,
    justifyContent: "space-between",
    marginTop: 14,
    paddingHorizontal: 18,
  },
  monthArrow: {
    alignItems: "center",
    height: 38,
    justifyContent: "center",
    width: 38,
  },
  monthTitle: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 15.5,
  },
  weekHeader: {
    flexDirection: "row",
    height: 24,
    marginTop: 12,
    paddingHorizontal: 12,
  },
  weekDay: {
    color: "#A32035",
    flex: 1,
    fontFamily: fonts.semibold,
    fontSize: 13.5,
    lineHeight: 24,
    textAlign: "center",
  },
  calendar: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 12,
    paddingHorizontal: 12,
  },
  dayCell: {
    alignItems: "center",
    height: DAY_HEIGHT,
    justifyContent: "center",
    width: `${100 / 7}%`,
  },
  bandFull: {
    backgroundColor: colors.rangeFill,
    height: CIRCLE,
    left: 0,
    position: "absolute",
    right: 0,
  },
  bandRight: {
    backgroundColor: colors.rangeFill,
    height: CIRCLE,
    left: "50%",
    position: "absolute",
    right: 0,
  },
  bandLeft: {
    backgroundColor: colors.rangeFill,
    height: CIRCLE,
    left: 0,
    position: "absolute",
    right: "50%",
  },
  dayCircle: {
    alignItems: "center",
    borderRadius: CIRCLE / 2,
    height: CIRCLE,
    justifyContent: "center",
    width: CIRCLE,
  },
  selectedDayCircle: {
    backgroundColor: colors.red,
  },
  dayText: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 13.5,
  },
  outsideMonthText: {
    color: "#C4C4C4",
  },
  disabledDayText: {
    color: "#CFCFCF",
  },
  selectedDayText: {
    color: colors.onRed,
    fontFamily: fonts.semibold,
  },
  footer: {
    flex: 1,
    justifyContent: "flex-end",
  },
  dateSummaries: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 74,
    paddingHorizontal: 20,
  },
  dateSummary: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 14,
    elevation: 2,
    flex: 1,
    flexDirection: "row",
    height: 88,
    paddingBottom: 10,
    paddingLeft: 11,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
  },
  dateSummaryText: {
    flex: 1,
    marginLeft: 15,
  },
  dateLabel: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 18,
  },
  dateValue: {
    color: "#1A1A1A",
    fontFamily: fonts.medium,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 6,
  },
});