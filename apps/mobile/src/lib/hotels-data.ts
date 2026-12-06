import type { Hotel } from "@/types";

const base = ["wifi", "spa", "breakfast", "pool", "parking", "roomService"] as const;

export const hotels: Hotel[] = [
  {
    id: "1",
    slug: "fairmont-singapore",
    name: "Fairmont Singapore",
    rating: 4.5,
    reviews: 1200,
    address: "80 Bras Basah Rd, Singapore 189560",
    city: "Singapore",
    image: require("../../assets/images/hotels/fairmont.jpg"),
    pricePerNight: 1400,
    taxesPerNight: 100,
    facilities: [...base, "bar", "gym"],
  },
  {
    id: "2",
    slug: "marina-bay-sands",
    name: "Marina Bay Sands",
    rating: 4.7,
    reviews: 1100,
    address: "10 Bayfront Ave, Singapore 018956",
    city: "Singapore",
    image: require("../../assets/images/hotels/marina-bay-sands.jpg"),
    pricePerNight: 1150,
    taxesPerNight: 100,
    facilities: [...base, "bar", "gym"],
  },
  {
    id: "3",
    slug: "resorts-world-sentosa",
    name: "Resorts World Sentosa",
    rating: 4.3,
    reviews: 980,
    address: "8 Sentosa Gateway, Singapore 098269",
    city: "Singapore",
    image: require("../../assets/images/hotels/resorts-world-sentosa.jpg"),
    pricePerNight: 1000,
    taxesPerNight: 100,
    facilities: [...base, "beach", "gym"],
  },
];
