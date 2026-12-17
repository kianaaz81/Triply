import { createBrowserRouter } from "react-router-dom";
import DashboardPage from "../features/dashboard/DashboardPage";
import DiscoverPage from "../features/discover/DiscoverPage";
import TripsPage from "../features/trips/TripsPage";
import SavedPlacesPage from "../features/saved-places/SavedPlaces";
import BudgetPage from "../features/budget/BudgetPage";
import MainLayout from "../components/layout/MainLayout";
import SettingsPage from "../features/setting/SettingPage";
import DestinationDetailsPage from "../features/discover/DestinationDetailsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "discover",
        element: <DiscoverPage />,
      },
      {
        path: "trips",
        element: <TripsPage />,
      },
      {
        path: "saved",
        element: <SavedPlacesPage />,
      },
      {
        path: "budget",
        element: <BudgetPage />,
      },
      {
        path: "settings",
        element: <SettingsPage />,
      },
      {
       path: "destinations/:destinationId",
       element: <DestinationDetailsPage />,
      },
    ],
  },
]);
