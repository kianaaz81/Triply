import type { Trip } from "../types/trip";

import parisImage from "../../../assets/cities/paris.jpg";
import kyotoImage from "../../../assets/cities/kyoto.jpg";
import baliImage from "../../../assets/cities/bali.jpg";

export const trips: Trip[] = [
  {
    id: 1,
    destinationId: 1,
    destination: "Paris",
    country: "France",
    image: parisImage,
    startDate: "2027-03-15",
    endDate: "2027-03-22",
    status: "Upcoming",
    travelers: 2,
    budget: 2400,
  },
  {
    id: 2,
    destinationId: 2,
    destination: "Kyoto",
    country: "Japan",
    image: kyotoImage,
    startDate: "2027-05-10",
    endDate: "2027-05-18",
    status: "Planning",
    travelers: 1,
    budget: 3200,
  },
  {
    id: 3,
    destinationId: 3,
    destination: "Bali",
    country: "Indonesia",
    image: baliImage,
    startDate: "2026-08-05",
    endDate: "2026-08-12",
    status: "Completed",
    travelers: 2,
    budget: 1800,
  },
];