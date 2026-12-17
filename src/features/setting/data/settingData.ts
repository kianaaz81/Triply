import type { AppSettings } from "../types/setting";
export const initialSettings: AppSettings = {
  profile: {
    name: "Kiana",
    email: "kiana@example.com",
    location: "Tehran, Iran",
  },

  preferences: {
    currency: "USD",
    language: "English",
    dateFormat: "DD/MM/YYYY",
  },

  notifications: {
    tripReminders: true,
    budgetAlerts: true,
    travelRecommendations: false,
    productUpdates: false,
  },
};
