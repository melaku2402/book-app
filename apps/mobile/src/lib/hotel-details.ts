import type { ImageSourcePropType } from "react-native";

export type HotelPhoto = {
  id: string;
  caption: string;
  source: ImageSourcePropType;
};

export type HotelFacility = {
  id: string;
  label: string;
  icon: "wifi" | "parking" | "pool" | "gym" | "restaurant" | "ac" | "spa" | "breakfast";
};

export type HotelReview = {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
};

export type HotelDetails = {
  slug: string;
  name: string;
  city: string;
  address: string;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  description: string;
  photos: HotelPhoto[];
  facilities: HotelFacility[];
  reviews: HotelReview[];
  checkInTime: string;
  checkOutTime: string;
};

// Change this to your currency symbol / code.
export const CURRENCY = "$";

// Local placeholder. Replace with { uri: "https://..." } when the backend sends photos.
const PLACEHOLDER = require("../../assets/images/placeholder-hotel.jpg");

function hash(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) {
    h = (h * 31 + text.charCodeAt(i)) % 100000;
  }
  return h;
}

function titleFromSlug(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

const PHOTO_CAPTIONS = ["Exterior", "Lobby", "Deluxe Room", "Restaurant", "Pool"];

const ALL_FACILITIES: HotelFacility[] = [
  { id: "wifi", label: "Free Wi-Fi", icon: "wifi" },
  { id: "parking", label: "Parking", icon: "parking" },
  { id: "pool", label: "Swimming Pool", icon: "pool" },
  { id: "gym", label: "Fitness Center", icon: "gym" },
  { id: "restaurant", label: "Restaurant", icon: "restaurant" },
  { id: "ac", label: "Air Conditioning", icon: "ac" },
  { id: "spa", label: "Spa", icon: "spa" },
  { id: "breakfast", label: "Breakfast", icon: "breakfast" },
];

const REVIEWS: HotelReview[] = [
  {
    id: "r1",
    author: "Selam T.",
    rating: 5,
    date: "Oct 2026",
    comment:
      "Very clean room and friendly staff. Check-in was fast and the breakfast was great.",
  },
  {
    id: "r2",
    author: "Daniel M.",
    rating: 4,
    date: "Sep 2026",
    comment:
      "Good location and comfortable bed. Wi-Fi was a little slow in the evening.",
  },
  {
    id: "r3",
    author: "Hanna G.",
    rating: 5,
    date: "Aug 2026",
    comment: "Lovely stay with my family. The family room was spacious and quiet.",
  },
  {
    id: "r4",
    author: "Michael B.",
    rating: 4,
    date: "Jul 2026",
    comment: "Great value for the price. Would stay again on my next trip.",
  },
];

type Overrides = {
  name?: string;
  city?: string;
  rating?: number;
  pricePerNight?: number;
};

// MOCK. Later this becomes: GET /hotels/:slug from the backend.
export function getHotelDetails(slug: string, overrides: Overrides = {}): HotelDetails {
  const seed = hash(slug);
  const name = overrides.name || titleFromSlug(slug) || "Hotel";
  const city = overrides.city || "Bahir Dar";

  return {
    slug,
    name,
    city,
    address: `${name}, ${city}, Ethiopia`,
    rating: overrides.rating ?? Math.round((4 + (seed % 10) / 10) * 10) / 10,
    reviewCount: 80 + (seed % 400),
    pricePerNight: overrides.pricePerNight ?? 60 + (seed % 12) * 10,
    description:
      `${name} is a comfortable hotel in the heart of ${city}. ` +
      "Rooms are bright and quiet, with a private bathroom, a work desk and fast Wi-Fi. " +
      "Guests can enjoy the on-site restaurant, a daily breakfast and friendly 24-hour reception. " +
      "Shops, cafes and the main sights are a short walk or drive away, and the staff are happy to " +
      "help with transport and local tips.",
    photos: PHOTO_CAPTIONS.map((caption, index) => ({
      id: `p${index}`,
      caption,
      source: PLACEHOLDER,
    })),
    facilities: ALL_FACILITIES,
    reviews: REVIEWS,
    checkInTime: "14:00",
    checkOutTime: "12:00",
  };
}

export function ratingLabel(rating: number): string {
  if (rating >= 4.5) return "Excellent";
  if (rating >= 4) return "Very good";
  if (rating >= 3) return "Good";
  return "Fair";
}