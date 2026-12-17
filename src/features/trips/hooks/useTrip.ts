import { useEffect, useState } from "react";

import { trips as initialTrips } from "../data/tripData";

import type { Trip } from "../types/trip";

import {
  getStorageItem,
  setStorageItem,
} from "../../../utils/storage";

const STORAGE_KEY = "triply-trips";

export function useTrips() {
  const [trips, setTrips] = useState<Trip[]>(() =>
    getStorageItem<Trip[]>(STORAGE_KEY, initialTrips)
  );

  useEffect(() => {
    setStorageItem(STORAGE_KEY, trips);
  }, [trips]);

  const addTrip = (newTrip: Trip) => {
    setTrips((currentTrips) => [
      newTrip,
      ...currentTrips,
    ]);
  };

  const updateTrip = (updatedTrip: Trip) => {
    setTrips((currentTrips) =>
      currentTrips.map((trip) =>
        trip.id === updatedTrip.id ? updatedTrip : trip
      )
    );
  };

  const deleteTrip = (tripId: number) => {
    setTrips((currentTrips) =>
      currentTrips.filter((trip) => trip.id !== tripId)
    );
  };

  return {
    trips,
    addTrip,
    updateTrip,
    deleteTrip,
  };
}