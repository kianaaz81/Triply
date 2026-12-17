
import { useEffect, useState } from "react";

import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";

import { useSettings } from "../context/SettingsContext";

function ProfileSettings() {
  const { settings, updateProfile } = useSettings();

  const [name, setName] = useState(settings.profile.name);
  const [email, setEmail] = useState(settings.profile.email);
  const [location, setLocation] = useState(settings.profile.location);
  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setName(settings.profile.name);
    setEmail(settings.profile.email);
    setLocation(settings.profile.location);
  }, [settings.profile]);

  const emailIsValid =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const nameError = submitted && !name.trim();
  const emailError = submitted && !emailIsValid;
  const locationError = submitted && !location.trim();

  const hasChanges =
    name !== settings.profile.name ||
    email !== settings.profile.email ||
    location !== settings.profile.location;

  const handleSave = () => {
    setSubmitted(true);
    setSaved(false);

    if (!name.trim() || !emailIsValid || !location.trim()) {
      return;
    }

    updateProfile({
      name: name.trim(),
      email: email.trim(),
      location: location.trim(),
    });

    setSaved(true);
    setSubmitted(false);
  };

  return (
    <Card
      className="interactive-card"
      elevation={0}
      sx={{
        border: 1,
        borderColor: "divider",
        borderRadius: 3.5,
        overflow: "hidden",
      }}
    >
      <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
        <Stack spacing={3}>
          {/* User Preview */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{ alignItems: { xs: "flex-start", sm: "center" } }}
          >
            <Avatar
              sx={{
                width: 68,
                height: 68,
                backgroundColor: "secondary.light",
                color: "primary.dark",
                fontSize: 30,
              }}
            >
              <PersonRoundedIcon fontSize="inherit" />
            </Avatar>

            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                {settings.profile.name || "Your Profile"}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {settings.profile.email}
              </Typography>

              <Stack
                direction="row"
                spacing={0.5}
                sx={{ alignItems: "center", mt: 0.7 }}
              >
                <LocationOnRoundedIcon
                  sx={{ fontSize: 16, color: "primary.main" }}
                />

                <Typography variant="caption" color="text.secondary">
                  {settings.profile.location || "Location not set"}
                </Typography>
              </Stack>
            </Box>
          </Stack>

          <Box
            sx={{
              borderTop: 1,
              borderColor: "divider",
              pt: 3,
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 800, mb: 0.5 }}
            >
              Personal Information
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 2.5 }}
            >
              Update the personal details associated with your account.
            </Typography>

            <Grid container spacing={2.5}>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Full Name"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    setSaved(false);
                  }}
                  error={Boolean(nameError)}
                  helperText={
                    nameError ? "Name is required." : " "
                  }
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Email Address"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setSaved(false);
                  }}
                  error={Boolean(emailError)}
                  helperText={
                    emailError
                      ? "Please enter a valid email address."
                      : " "
                  }
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Location"
                  placeholder="Enter your location"
                  value={location}
                  onChange={(event) => {
                    setLocation(event.target.value);
                    setSaved(false);
                  }}
                  error={Boolean(locationError)}
                  helperText={
                    locationError ? "Location is required." : " "
                  }
                />
              </Grid>
            </Grid>
          </Box>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "stretch", sm: "center" },
              gap: 1.5,
            }}
          >
            <Typography
              variant="caption"
              color={saved ? "success.main" : "text.secondary"}
            >
              {saved
                ? "Your profile has been updated."
                : "Changes are saved when you click Save Profile."}
            </Typography>

            <Button
              variant="contained"
              startIcon={<SaveRoundedIcon />}
              onClick={handleSave}
              disabled={!hasChanges}
              className="interactive-button"
              sx={{
                borderRadius: 2,
                px: 2.5,
                textTransform: "none",
                fontWeight: 700,
              }}
            >
              Save Profile
            </Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default ProfileSettings;
