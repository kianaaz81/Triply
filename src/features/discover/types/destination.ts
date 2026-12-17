export type Continent =
  | "Europe"
  | "Asia"
  | "Africa"
  | "North America";

export interface Destination {
  id: number;
  name: string;
  country: string;
  continent: Continent;
  description: string;
  image: string;
  rating: number;
  budget: "Budget" | "Moderate" | "Luxury";
}
