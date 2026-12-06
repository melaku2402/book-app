// MOCK data for the Home screen. Later: GET /destinations and GET /hotels/popular.

export type Destination = { id: string; name: string; subtitle: string };

export const POPULAR_DESTINATIONS: Destination[] = [
  { id: "addis-ababa", name: "Addis Ababa", subtitle: "Capital city" },
  { id: "bahir-dar", name: "Bahir Dar", subtitle: "Lake Tana" },
  { id: "gondar", name: "Gondar", subtitle: "Castles and history" },
  { id: "lalibela", name: "Lalibela", subtitle: "Rock-hewn churches" },
  { id: "hawassa", name: "Hawassa", subtitle: "Lake and resorts" },
  { id: "dire-dawa", name: "Dire Dawa", subtitle: "East Ethiopia" },
  { id: "arba-minch", name: "Arba Minch", subtitle: "Lakes and nature" },
  { id: "mekelle", name: "Mekelle", subtitle: "North Ethiopia" },
];

export type PopularHotel = {
  slug: string;
  name: string;
  city: string;
  rating: number;
  pricePerNight: number;
};

// IMPORTANT: use slugs that exist in your results mock data,
// so "Select room" on the hotel page can find the hotel.
export const POPULAR_HOTELS: PopularHotel[] = [
  { slug: "lake-view-hotel", name: "Lake View Hotel", city: "Bahir Dar", rating: 4.7, pricePerNight: 85 },
  { slug: "castle-garden-lodge", name: "Castle Garden Lodge", city: "Gondar", rating: 4.5, pricePerNight: 70 },
  { slug: "capital-plaza-hotel", name: "Capital Plaza Hotel", city: "Addis Ababa", rating: 4.8, pricePerNight: 120 },
  { slug: "rift-lake-resort", name: "Rift Lake Resort", city: "Hawassa", rating: 4.6, pricePerNight: 95 },
  { slug: "rock-valley-lodge", name: "Rock Valley Lodge", city: "Lalibela", rating: 4.4, pricePerNight: 65 },
];