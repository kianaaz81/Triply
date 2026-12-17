import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import type { ReactNode } from "react";

import {
  getStorageItem,
  setStorageItem,
} from "../../../utils/storage";

interface SavedPlacesContextType {
  savedIds: number[];
  isSaved: (id: number) => boolean;
  toggleSavedPlace: (id: number) => void;
}

const STORAGE_KEY = "triply-saved-places";

const SavedPlacesContext =
  createContext<SavedPlacesContextType | null>(null);

interface SavedPlacesProviderProps {
  children: ReactNode;
}

export function SavedPlacesProvider({
  children,
}: SavedPlacesProviderProps) {
  const [savedIds, setSavedIds] = useState<number[]>(() =>
    getStorageItem<number[]>(STORAGE_KEY, [])
  );

  useEffect(() => {
    setStorageItem(STORAGE_KEY, savedIds);
  }, [savedIds]);

  const isSaved = (id: number) => savedIds.includes(id);

  const toggleSavedPlace = (id: number) => {
    setSavedIds((currentIds) =>
      currentIds.includes(id)
        ? currentIds.filter((item) => item !== id)
        : [...currentIds, id]
    );
  };

  return (
    <SavedPlacesContext.Provider
      value={{
        savedIds,
        isSaved,
        toggleSavedPlace,
      }}
    >
      {children}
    </SavedPlacesContext.Provider>
  );
}

export function useSavedPlaces() {
  const context = useContext(SavedPlacesContext);

  if (!context) {
    throw new Error(
      "useSavedPlaces must be used inside SavedPlacesProvider"
    );
  }

  return context;
}