
import { useState } from "react";

import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Stack,
  Typography,
} from "@mui/material";

import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import NotificationsActiveRoundedIcon from "@mui/icons-material/NotificationsActiveRounded";

import { useSettings } from "./context/SettingsContext";

import ProfileSettings from "./components/ProfileSettings";
import PreferenceSettings from "./components/PreferenceSettings";
import NotificationSettings from "./components/NotificationSettings";

function SettingsPage() {
  const { resetSettings } = useSettings();

  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [showResetMessage, setShowResetMessage] = useState(false);

  const handleReset = () => {
    resetSettings();
    setResetDialogOpen(false);
    setShowResetMessage(true);
  };

  return (
    <Stack spacing={4} className="page-transition">
      {/* Header */}
      <Box>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", mb: 1 }}
        >
          <SettingsRoundedIcon
            sx={{ color: "primary.main", fontSize: 20 }}
          />

          <Typography
            variant="overline"
            sx={{
              color: "primary.main",
              fontWeight: 700,
              letterSpacing: 1.5,
            }}
          >
            PERSONALIZE YOUR SPACE
          </Typography>
        </Stack>

        <Typography
          variant="h4"
          sx={{ fontWeight: 800, letterSpacing: -1, mb: 1 }}
        >
          Settings
        </Typography>

        <Typography color="text.secondary">
          Manage your profile, preferences and notification experience.
        </Typography>
      </Box>

      {showResetMessage && (
        <Alert
          severity="success"
          onClose={() => setShowResetMessage(false)}
          sx={{ borderRadius: 2.5 }}
        >
          Your settings have been restored to their defaults.
        </Alert>
      )}

      {/* Profile */}
      <Box>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", mb: 2 }}
        >
          <PersonRoundedIcon sx={{ color: "primary.main" }} />

          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            Your Profile
          </Typography>
        </Stack>

        <ProfileSettings />
      </Box>

      {/* Preferences */}
      <Box>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", mb: 2 }}
        >
          <TuneRoundedIcon sx={{ color: "primary.main" }} />

          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            App Preferences
          </Typography>
        </Stack>

        <PreferenceSettings />
      </Box>

      {/* Notifications */}
      <Box>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", mb: 2 }}
        >
          <NotificationsActiveRoundedIcon
            sx={{ color: "primary.main" }}
          />

          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            Notifications
          </Typography>
        </Stack>

        <NotificationSettings />
      </Box>

      {/* Reset */}
      <Box
        sx={{
          p: { xs: 2.5, md: 3 },
          border: 1,
          borderColor: "rgba(211, 47, 47, 0.2)",
          borderRadius: 3.5,
          backgroundColor: "rgba(211, 47, 47, 0.025)",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
              Reset Settings
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.5 }}
            >
              Restore your profile, preferences and notifications to
              their original values.
            </Typography>
          </Box>

          <Button
            color="error"
            variant="outlined"
            startIcon={<RestartAltRoundedIcon />}
            onClick={() => setResetDialogOpen(true)}
            sx={{
              borderRadius: 2,
              px: 2,
              fontWeight: 700,
              textTransform: "none",
              flexShrink: 0,
            }}
          >
            Reset to Default
          </Button>
        </Stack>
      </Box>

      {/* Confirmation Dialog */}
      <Dialog
        open={resetDialogOpen}
        onClose={() => setResetDialogOpen(false)}
        maxWidth="xs"
        fullWidth
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: 3.5,
            backgroundImage: "none",
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>
          Reset Settings?
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            Are you sure you want to restore all your settings to their
            default values? This action cannot be undone.
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button
            color="inherit"
            onClick={() => setResetDialogOpen(false)}
            sx={{ textTransform: "none" }}
          >
            Cancel
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={handleReset}
            sx={{
              borderRadius: 2,
              fontWeight: 700,
              textTransform: "none",
            }}
          >
            Yes, Reset
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}

export default SettingsPage;
