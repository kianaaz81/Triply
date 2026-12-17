
import { Stack } from "@mui/material";

import { useSettings } from "../setting/context/SettingsContext";

import WelcomeSection from "./components/WelcomeSection";
import StatsSection from "./components/StatesSection";
import UpcomingTrips from "./components/UpcomingSection";

function DashboardPage() {
  const { settings } = useSettings();
  const { dateFormat } = settings.preferences;

  return (
    <Stack spacing={4}>
      <WelcomeSection />
      <StatsSection />
      <UpcomingTrips dateFormat={dateFormat} />
    </Stack>
  );
}

export default DashboardPage;
