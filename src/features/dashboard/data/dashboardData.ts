export interface DashboardStat {
  id: number;
  title: string;
  value: string;
  description: string;
}

export interface UpcomingTrip {
  id: number;
  destination: string;
  country: string;
  date: string;
  image: string;
}

import parisImage from "../../../assets/cities/paris.jpg";
import kyotoImage from "../../../assets/cities/kyoto.jpg";
import romeImage from "../../../assets/cities/rome.jpg";

export const dashboardStats: DashboardStat[] = [
  {
    id: 1,
    title: "Total Trips",
    value: "12",
    description: "All your planned trips",
  },
  {
    id: 2,
    title: "Countries Visited",
    value: "8",
    description: "Explore more places",
  },
  {
    id: 3,
    title: "Saved Places",
    value: "24",
    description: "Your travel wishlist",
  },
  {
    id: 4,
    title:"Active Trip Budgets",
    value: "$10,150",
    description:"Combined allocation"
  }
];

export const upcomingTrips: UpcomingTrip[] = [
  {
    id: 1,
    destination: "Paris",
    country: "France",
    date: "June 15 - June 22, 2027",
    image: parisImage
  },
  {
    id: 2,
    destination: "Kyoto",
    country: "Japan",
    date: "July 10 - July 18, 2027",
    image:kyotoImage
  },
  {
    id:3,
    destination: "Rome",
    country: "Italy",
    date: "May 15 - May 23 , 2027",
    image:romeImage
  }
];
