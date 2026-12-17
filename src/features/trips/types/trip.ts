export type TripStatus = "Upcoming" | "Completed" | "Planning";

export interface Trip {
  id: number;
  destinationId: number;
  destination: string;
  country: string;
  image: string;
  startDate: string;
  endDate: string;
  status: TripStatus;
  travelers: number;
  budget: number;
}