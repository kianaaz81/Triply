
import { useMemo } from "react";

import type { Trip } from "../types/trip";

import type {
  TripSortOption,
  TripStatusFilter,
} from "../components/TripsFilters";

interface UseFilteredTripsParams {
  trips: Trip[];
  search: string;
  status: TripStatusFilter;
  sortBy: TripSortOption;
}

export function useFilteredTrips({
  trips,
  search,
  status,
  sortBy,
}: UseFilteredTripsParams) {
  return useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const filteredTrips = trips.filter((trip) => {
      const matchesSearch =
        trip.destination.toLowerCase().includes(normalizedSearch) ||
        trip.country.toLowerCase().includes(normalizedSearch);

      const matchesStatus =
        status === "All" || trip.status === status;

      return matchesSearch && matchesStatus;
    });

    return [...filteredTrips].sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return b.startDate.localeCompare(a.startDate);

        case "oldest":
          return a.startDate.localeCompare(b.startDate);

        case "budget-high":
          return b.budget - a.budget;

        case "budget-low":
          return a.budget - b.budget;

        default:
          return 0;
      }
    });
  }, [trips, search, status, sortBy]);
}
