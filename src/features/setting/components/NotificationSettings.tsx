
import {
  Box,
  Card,
  CardContent,
  Stack,
  Switch,
  Typography,
} from "@mui/material";

import FlightTakeoffRoundedIcon from "@mui/icons-material/FlightTakeoffRounded";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";
import CampaignRoundedIcon from "@mui/icons-material/CampaignRounded";

import { useSettings } from "../context/SettingsContext";

import type { NotificationSettings as NotificationSettingsType } from "../types/setting";

interface NotificationOption {
  key: keyof NotificationSettingsType;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const notificationOptions: NotificationOption[] = [
  {
    key: "tripReminders",
    title: "Trip Reminders",
    description: "Get reminders about your upcoming trips.",
    icon: <FlightTakeoffRoundedIcon />,
  },
  {
    key: "budgetAlerts",
    title: "Budget Alerts",
    description: "Receive alerts when your spending approaches your budget.",
    icon: <AccountBalanceWalletRoundedIcon />,
  },
  {
    key: "travelRecommendations",
    title: "Travel Recommendations",
    description: "Get suggestions for destinations and activities.",
    icon: <ExploreRoundedIcon />,
  },
  {
    key: "productUpdates",
    title: "Product Updates",
    description: "Stay informed about new features and updates.",
    icon: <CampaignRoundedIcon />,
  },
];

function NotificationSettings() {
  const { settings, updateNotifications } = useSettings();

  const handleChange = (
    key: keyof NotificationSettingsType,
    checked: boolean
  ) => {
    updateNotifications({
      [key]: checked,
    });
  };

  const enabledCount = notificationOptions.filter(
    (option) => settings.notifications[option.key]
  ).length;

  return (
    <Card
      elevation={0}
      sx={{
        border: 1,
        borderColor: "divider",
        borderRadius: 3.5,
      }}
    >
      <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
        <Stack spacing={2.5}>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                Notification Preferences
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Choose what you'd like to hear about.
              </Typography>
            </Box>

            <Typography
              variant="caption"
              sx={{
                color: "primary.main",
                fontWeight: 700,
                whiteSpace: "nowrap",
              }}
            >
              {enabledCount} / {notificationOptions.length} enabled
            </Typography>
          </Stack>

          {notificationOptions.map((option, index) => {
            const checked = settings.notifications[option.key];

            return (
              <Box
                key={option.key}
                sx={{
                  pt: index === 0 ? 0 : 2,
                  borderTop: index === 0 ? 0 : 1,
                  borderColor: "divider",
                }}
              >
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: "center", minWidth: 0 }}
                  >
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        flexShrink: 0,
                        borderRadius: 2.5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "primary.dark",
                        backgroundColor: "secondary.light",
                      }}
                    >
                      {option.icon}
                    </Box>

                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 700 }}
                      >
                        {option.title}
                      </Typography>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 0.3 }}
                      >
                        {option.description}
                      </Typography>
                    </Box>
                  </Stack>

                  <Switch
                    checked={checked}
                    onChange={(event) =>
                      handleChange(option.key, event.target.checked)
                    }
                      slotProps={{
                      input: {
                      "aria-label": option.title,
                       },
                     }}
                    color="primary"
                  />
                </Stack>
              </Box>
            );
          })}

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              pt: 1.5,
              borderTop: 1,
              borderColor: "divider",
            }}
          >
            Notification preferences are saved automatically.
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default NotificationSettings;
