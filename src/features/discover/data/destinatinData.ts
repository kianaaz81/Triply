
import type { Destination } from "../types/destination";

import parisImage from "../../../assets/cities/paris.jpg";
import kyotoImage from "../../../assets/cities/kyoto.jpg";
import baliImage from "../../../assets/cities/bali.jpg";
import romeImage from "../../../assets/cities/rome.jpg";
import capeTownImage from "../../../assets/cities/cape town.jpg";
import newYorkImage from "../../../assets/cities/new york.jpg";

export const destinations: Destination[] = [
  {
    id: 1,
    name: "Paris",
    country: "France",
    continent: "Europe",
    description: "Discover the city of lights and romance.",
    image: parisImage,
    rating: 4.9,
    budget: "Luxury",
  },
  {
    id: 2,
    name: "Kyoto",
    country: "Japan",
    continent: "Asia",
    description: "Experience traditional Japanese culture.",
    image: kyotoImage,
    rating: 4.8,
    budget: "Moderate",
  },
  {
    id: 3,
    name: "Bali",
    country: "Indonesia",
    continent: "Asia",
    description: "Relax among tropical beaches and nature.",
    image: baliImage,
    rating: 4.7,
    budget: "Budget",
  },
  {
    id: 4,
    name: "Rome",
    country: "Italy",
    continent: "Europe",
    description: "Explore ancient history and Italian food.",
    image: romeImage,
    rating: 4.8,
    budget: "Moderate",
  },
  {
    id: 5,
    name: "Cape Town",
    country: "South Africa",
    continent: "Africa",
    description: "Enjoy breathtaking mountains and coastlines.",
    image: capeTownImage,
    rating: 4.6,
    budget: "Moderate",
  },
  {
    id: 6,
    name: "New York",
    country: "United States",
    continent: "North America",
    description: "Experience the energy of the city that never sleeps.",
    image: newYorkImage,
    rating: 4.8,
    budget: "Luxury",
  },
];
