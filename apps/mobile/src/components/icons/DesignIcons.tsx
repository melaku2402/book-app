import Svg, { Circle, Line, Path, Rect } from "react-native-svg";

type IconProps = {
  size?: number;
  color?: string;
};

/* ---------- Home screen (filled red icons) ---------- */

export function PinFilledIcon({ size = 26, color = "#E61C18" }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M12 1.5C8 1.5 4.8 4.7 4.8 8.7c0 5.3 7.2 13.8 7.2 13.8s7.2-8.5 7.2-13.8c0-4-3.2-7.2-7.2-7.2z"
        fill={color}
      />
      <Circle cx="12" cy="8.7" r="2.7" fill="#FFD3CF" />
    </Svg>
  );
}

export function CalendarFilledIcon({ size = 26, color = "#E61C18" }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Rect x="2.5" y="4" width="19" height="17.5" rx="3" fill={color} />
      <Rect x="7" y="1.8" width="2" height="5" rx="1" fill={color} />
      <Rect x="15" y="1.8" width="2" height="5" rx="1" fill={color} />
      <Rect x="2.5" y="8.6" width="19" height="1.5" fill="#FFD3CF" />
      <Rect x="5.5" y="12.2" width="7" height="1.6" rx="0.8" fill="#FFD3CF" />
      <Rect x="5.5" y="15.8" width="4.5" height="1.6" rx="0.8" fill="#FFD3CF" />
      <Rect x="14" y="13.2" width="4.8" height="5" rx="1" fill="#FFD3CF" />
    </Svg>
  );
}

export function PersonFilledIcon({ size = 26, color = "#E61C18" }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx="12" cy="7.2" r="4.6" fill={color} />
      <Path d="M2.8 21.5c0-4.9 4-8 9.2-8s9.2 3.1 9.2 8z" fill={color} />
      <Path
        d="M7.2 17.6c1.2-1.3 2.9-1.9 4.8-1.9s3.6.6 4.8 1.9"
        fill="none"
        stroke="#FFD3CF"
        strokeLinecap="round"
        strokeWidth="1.1"
      />
    </Svg>
  );
}

/* ---------- Select Date screen ---------- */

export function CalendarEditIcon({ size = 22, color = "#B4545C" }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Rect
        x="3"
        y="4.5"
        width="18"
        height="16.5"
        rx="3"
        fill="none"
        stroke={color}
        strokeWidth="1.7"
      />
      <Line x1="3" y1="9.5" x2="21" y2="9.5" stroke={color} strokeWidth="1.7" />
      <Line x1="8" y1="2.5" x2="8" y2="6" stroke={color} strokeLinecap="round" strokeWidth="1.7" />
      <Line x1="16" y1="2.5" x2="16" y2="6" stroke={color} strokeLinecap="round" strokeWidth="1.7" />
      <Line x1="6.8" y1="13.2" x2="11" y2="13.2" stroke={color} strokeLinecap="round" strokeWidth="1.5" />
      <Line x1="6.8" y1="16.8" x2="10" y2="16.8" stroke={color} strokeLinecap="round" strokeWidth="1.5" />
      <Path
        d="M13 18.6l.5-2.2 3.6-3.6 1.7 1.7-3.6 3.6z"
        fill="none"
        stroke={color}
        strokeLinejoin="round"
        strokeWidth="1.4"
      />
    </Svg>
  );
}

/* ---------- Room Type screen (line icons, 48 x 44) ---------- */

type BedProps = { color?: string; size?: number };

const sw = 2.2;

export function SingleBedIcon({ color = "#111111", size = 48 }: BedProps) {
  return (
    <Svg width={size} height={(size * 44) / 48} viewBox="0 0 48 44" fill="none">
      <Rect x="10" y="3.5" width="28" height="15" rx="4" stroke={color} strokeWidth={sw} />
      <Path
        d="M4.5 22c0-2.2 1.8-4 4-4h31c2.2 0 4 1.8 4 4v10h-39z"
        stroke={color}
        strokeLinejoin="round"
        strokeWidth={sw}
      />
      <Line x1="4.5" y1="27.5" x2="43.5" y2="27.5" stroke={color} strokeWidth={sw} />
      <Rect x="8" y="32" width="5" height="7" rx="2.5" stroke={color} strokeWidth={sw} />
      <Rect x="35" y="32" width="5" height="7" rx="2.5" stroke={color} strokeWidth={sw} />
    </Svg>
  );
}

export function DoubleBedIcon({ color = "#111111", size = 48 }: BedProps) {
  return (
    <Svg width={size} height={(size * 44) / 48} viewBox="0 0 48 44" fill="none">
      <Rect x="8" y="3" width="32" height="18" rx="4" stroke={color} strokeWidth={sw} />
      <Rect x="12" y="8" width="10" height="5" rx="1.6" stroke={color} strokeWidth={sw - 0.4} />
      <Rect x="26" y="8" width="10" height="5" rx="1.6" stroke={color} strokeWidth={sw - 0.4} />
      <Path
        d="M4 22.5c0-3 2-5 5-5h30c3 0 5 2 5 5V32H4z"
        stroke={color}
        strokeLinejoin="round"
        strokeWidth={sw}
      />
      <Line x1="9" y1="23" x2="39" y2="23" stroke={color} strokeWidth={sw - 0.4} />
      <Line x1="4" y1="27.5" x2="44" y2="27.5" stroke={color} strokeWidth={sw} />
      <Rect x="7.5" y="32" width="5" height="7" rx="2.5" stroke={color} strokeWidth={sw} />
      <Rect x="35.5" y="32" width="5" height="7" rx="2.5" stroke={color} strokeWidth={sw} />
    </Svg>
  );
}

export function TwinBedIcon({ color = "#111111", size = 48 }: BedProps) {
  return (
    <Svg width={size} height={(size * 44) / 48} viewBox="0 0 48 44" fill="none">
      <Rect x="5" y="3.5" width="14" height="13" rx="3.5" stroke={color} strokeWidth={sw} />
      <Rect x="29" y="3.5" width="14" height="13" rx="3.5" stroke={color} strokeWidth={sw} />
      <Path d="M8.5 12.2q2.5-3 5 0M32.5 12.2q2.5-3 5 0" stroke={color} strokeLinecap="round" strokeWidth={sw - 0.6} />
      <Path
        d="M3.5 22c0-3 2-5 5-5H21v15H3.5zM44.5 22c0-3-2-5-5-5H27v15h17.5z"
        stroke={color}
        strokeLinejoin="round"
        strokeWidth={sw}
      />
      <Line x1="3.5" y1="27.5" x2="21" y2="27.5" stroke={color} strokeWidth={sw} />
      <Line x1="27" y1="27.5" x2="44.5" y2="27.5" stroke={color} strokeWidth={sw} />
      <Rect x="6" y="32" width="5" height="7" rx="2.5" stroke={color} strokeWidth={sw} />
      <Rect x="37" y="32" width="5" height="7" rx="2.5" stroke={color} strokeWidth={sw} />
    </Svg>
  );
}

export function FamilyRoomIcon({ color = "#111111", size = 48 }: BedProps) {
  return (
    <Svg width={size} height={(size * 44) / 48} viewBox="0 0 48 44" fill="none">
      <Circle cx="13.5" cy="9" r="6" stroke={color} strokeWidth={sw} />
      <Circle cx="34.5" cy="9" r="6" stroke={color} strokeWidth={sw} />
      <Path d="M9.8 11.5q3.7-5 7.4 0M30.8 11.5q3.7-5 7.4 0" stroke={color} strokeLinecap="round" strokeWidth={sw - 0.6} />
      <Path
        d="M5.5 31.5v-9c0-3 1.7-5 4.5-5h7c2.8 0 4.5 2 4.5 5v9M26.5 31.5v-9c0-3 1.7-5 4.5-5h7c2.8 0 4.5 2 4.5 5v9"
        stroke={color}
        strokeLinejoin="round"
        strokeWidth={sw}
      />
      <Line x1="5.5" y1="27.5" x2="21.5" y2="27.5" stroke={color} strokeWidth={sw} />
      <Line x1="26.5" y1="27.5" x2="42.5" y2="27.5" stroke={color} strokeWidth={sw} />
      <Path d="M8 31.5v7M19 31.5v7M29 31.5v7M40 31.5v7" stroke={color} strokeLinecap="round" strokeWidth={sw + 0.4} />
    </Svg>
  );
}