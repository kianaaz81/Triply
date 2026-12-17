
import {
  Box,
  Card,
  CardContent,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import AttachMoneyRoundedIcon from "@mui/icons-material/AttachMoneyRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";

import { useSettings } from "../context/SettingsContext";

import type {
  Currency,
  Language,
  DateFormat,
} from "../types/setting";

function PreferenceSettings() {
  const { settings, updatePreferences } = useSettings();

  const { currency, language, dateFormat } =
    settings.preferences;

  const preferences = [
    {
      title: "Currency",
      description: "Choose your preferred currency.",
      icon: <AttachMoneyRoundedIcon />,
      content: (
        <TextField
          select
          fullWidth
          label="Currency"
          value={currency}
          onChange={(event) =>
            updatePreferences({
              currency: event.target.value as Currency,
            })
          }
        >
          <MenuItem value="USD">USD - US Dollar</MenuItem>
          <MenuItem value="EUR">EUR - Euro</MenuItem>
          <MenuItem value="GBP">GBP - British Pound</MenuItem>
          <MenuItem value="IRR">IRR - Iranian Rial</MenuItem>
        </TextField>
      ),
    },
    {
      title: "Language",
      description: "Choose your preferred language.",
      icon: <LanguageRoundedIcon />,
      content: (
        <TextField
          select
          fullWidth
          label="Language"
          value={language}
          onChange={(event) =>
            updatePreferences({
              language: event.target.value as Language,
            })
          }
        >
          <MenuItem value="English">English</MenuItem>
          <MenuItem value="Persian">Persian</MenuItem>
          <MenuItem value="French">French</MenuItem>
        </TextField>
      ),
    },
    {
      title: "Date Format",
      description: "Choose how dates are displayed.",
      icon: <CalendarMonthRoundedIcon />,
      content: (
        <TextField
          select
          fullWidth
          label="Date Format"
          value={dateFormat}
          onChange={(event) =>
            updatePreferences({
              dateFormat: event.target.value as DateFormat,
            })
          }
        >
          <MenuItem value="MM/DD/YYYY">MM/DD/YYYY</MenuItem>
          <MenuItem value="DD/MM/YYYY">DD/MM/YYYY</MenuItem>
          <MenuItem value="YYYY-MM-DD">YYYY-MM-DD</MenuItem>
        </TextField>
      ),
    },
  ];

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
        <Stack spacing={3}>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
              Display Preferences
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Customize how information appears throughout Triply.
            </Typography>
          </Box>

          <Grid container spacing={2.5}>
            {preferences.map((preference) => (
              <Grid key={preference.title} size={{ xs: 12, md: 4 }}>
                <Stack spacing={1.5}>
                  <Stack
                    direction="row"
                    spacing={1.2}
                    sx={{ alignItems: "center" }}
                  >
                    <Box
                      sx={{
                        width: 38,
                        height: 38,
                        borderRadius: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "secondary.light",
                        color: "primary.dark",
                      }}
                    >
                      {preference.icon}
                    </Box>

                    <Box>
                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 700 }}
                      >
                        {preference.title}
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                      >
                        {preference.description}
                      </Typography>
                    </Box>
                  </Stack>

                  {preference.content}
                </Stack>
              </Grid>
            ))}
          </Grid>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              pt: 1.5,
              borderTop: 1,
              borderColor: "divider",
            }}
          >
            Your preferences are saved automatically.
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default PreferenceSettings;
