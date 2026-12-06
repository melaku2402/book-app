import type { ImageSourcePropType } from "react-native";

export type RoomType =
  | "Single Room"
  | "Double Room"
  | "Twin Room"
  | "Family Room";

export type FacilityId =
  | "wifi"
  | "spa"
  | "breakfast"
  | "bar"
  | "pool"
  | "beach"
  | "gym"
  | "parking"
  | "roomService";

export type Hotel = {
  id: string;
  slug: string;
  name: string;
  rating: number;
  reviews: number;
  address: string;
  city: string;
  image: ImageSourcePropType;
  /** Room price for one night, one Double Room. */
  pricePerNight: number;
  taxesPerNight: number;
  facilities: FacilityId[];
};

export type User = {
  id: string;
  fullName: string;
  email: string;
};

export type GuestDetails = {
  fullName: string;
  email: string;
  phoneCode: string;
  phone: string;
  nationality: string;
  specialRequests: string;
};

export type PaymentMethodId = "card" | "paypal" | "applepay" | "googlepay";

export type StayPricing = {
  nights: number;
  roomPrice: number;
  taxes: number;
  total: number;
};

export type ConfirmedBooking = {
  code: string;
  hotel: Hotel;
  checkIn: Date;
  checkOut: Date;
  roomType: RoomType;
  adults: number;
  rooms: number;
  pricing: StayPricing;
  guest: GuestDetails;
  paymentMethod: PaymentMethodId;
};