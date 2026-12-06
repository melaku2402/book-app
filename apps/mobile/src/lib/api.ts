/**
 * Mock data layer. Every function is async on purpose, so replacing the body
 * with a real call to the NestJS backend (e.g. fetch(`${API_URL}/hotels`))
 * needs no change in the screens.
 */
import { hotels } from "@/lib/hotels-data";
import type { FacilityId, Hotel, User } from "@/types";

// export const API_URL = process.env.EXPO_PUBLIC_API_URL;

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export type SearchParams = {
  destination: string;
  facilities: FacilityId[];
};

export async function searchHotels({
  destination,
  facilities,
}: SearchParams): Promise<Hotel[]> {
  await wait(450);
  const query = destination.trim().toLowerCase();

  return hotels.filter(
    (hotel) =>
      (!query ||
        `${hotel.name} ${hotel.city} ${hotel.address}`
          .toLowerCase()
          .includes(query)) &&
      facilities.every((facility) => hotel.facilities.includes(facility)),
  );
}

export async function getHotel(slug: string): Promise<Hotel | null> {
  await wait(150);
  return hotels.find((hotel) => hotel.slug === slug) ?? null;
}

export async function createBooking(): Promise<{ code: string }> {
  await wait(1300);
  return { code: `HB${Math.random().toString(36).slice(2, 8).toUpperCase()}` };
}

/* ------------------------------ accounts (mock) ------------------------------ */
// Passwords are kept in plain text ONLY because this is a temporary in-memory
// mock. The real backend must store a bcrypt hash and return a JWT.

type StoredUser = User & { password: string };

const users: StoredUser[] = [
  {
    id: "u1",
    fullName: "Demo User",
    email: "demo@hotel.com",
    password: "123456",
  },
];

const toUser = ({ id, fullName, email }: StoredUser): User => ({
  id,
  fullName,
  email,
});

const normalize = (email: string) => email.trim().toLowerCase();

export type SignUpInput = {
  fullName: string;
  email: string;
  password: string;
};

export async function signIn(email: string, password: string): Promise<User> {
  await wait(700);
  const found = users.find((user) => user.email === normalize(email));

  if (!found || found.password !== password) {
    throw new Error("Incorrect email or password.");
  }

  return toUser(found);
}

export async function signUp({
  fullName,
  email,
  password,
}: SignUpInput): Promise<User> {
  await wait(900);

  if (users.some((user) => user.email === normalize(email))) {
    throw new Error("An account with this email already exists.");
  }

  const created: StoredUser = {
    id: `u${users.length + 1}`,
    fullName: fullName.trim(),
    email: normalize(email),
    password,
  };
  users.push(created);

  return toUser(created);
}

/** Always succeeds, so the screen never reveals which emails have accounts. */
export async function requestPasswordReset(email: string): Promise<void> {
  void email;
  await wait(800);
}