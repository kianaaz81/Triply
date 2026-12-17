import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type {
  AppSettings,
  UserProfile,
  UserPreferences,
  NotificationSettings,
} from "../types/setting";

import {
  getStorageItem,
  setStorageItem,
} from "../../../utils/storage";
import { initialSettings } from "../data/settingData";

const STORAGE_KEY = "triply-settings";

interface SettingsContextValue {
  settings: AppSettings;
  updateProfile: (profile: Partial<UserProfile>) => void;
  updatePreferences: (
    preferences: Partial<UserPreferences>
  ) => void;
  updateNotifications: (
    notifications: Partial<NotificationSettings>
  ) => void;
  resetSettings: () => void;
}

const SettingsContext =
  createContext<SettingsContextValue | null>(null);

interface SettingsProviderProps {
  children: ReactNode;
}

export function SettingsProvider({
  children,
}: SettingsProviderProps) {
  const [settings, setSettings] = useState<AppSettings>(() =>
    getStorageItem<AppSettings>(STORAGE_KEY, initialSettings)
  );

  useEffect(() => {
    setStorageItem(STORAGE_KEY, settings);
  }, [settings]);

  const updateProfile = (profile: Partial<UserProfile>) => {
    setSettings((current) => ({
      ...current,
      profile: {
        ...current.profile,
        ...profile,
      },
    }));
  };

  const updatePreferences = (
    preferences: Partial<UserPreferences>
  ) => {
    setSettings((current) => ({
      ...current,
      preferences: {
        ...current.preferences,
        ...preferences,
      },
    }));
  };

  const updateNotifications = (
    notifications: Partial<NotificationSettings>
  ) => {
    setSettings((current) => ({
      ...current,
      notifications: {
        ...current.notifications,
        ...notifications,
      },
    }));
  };

  const resetSettings = () => {
    setSettings(initialSettings);
  };

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateProfile,
        updatePreferences,
        updateNotifications,
        resetSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);

  if (!context) {
    throw new Error(
      "useSettings must be used within SettingsProvider"
    );
  }

  return context;
}