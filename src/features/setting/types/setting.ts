
export type Currency = "USD" | "EUR" | "GBP" | "IRR";

export type Language = "English" | "Persian" | "French";

export type DateFormat = "MM/DD/YYYY" | "DD/MM/YYYY" | "YYYY-MM-DD";

export interface UserProfile {
  name: string;
  email: string;
  location: string;
}

export interface UserPreferences {
  currency: Currency;
  language: Language;
  dateFormat: DateFormat;
}

export interface NotificationSettings {
  tripReminders: boolean;
  budgetAlerts: boolean;
  travelRecommendations: boolean;
  productUpdates: boolean;
}

export interface AppSettings {
  profile: UserProfile;
  preferences: UserPreferences;
  notifications: NotificationSettings;
}
