
import {
  Box,
  Button,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";
import LuggageRoundedIcon from "@mui/icons-material/LuggageRounded";
import BookmarkRoundedIcon from "@mui/icons-material/BookmarkRounded";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import FlightTakeoffRoundedIcon from "@mui/icons-material/FlightTakeoffRounded";

import { NavLink, useLocation } from "react-router-dom";

interface SidebarProps {
  onNavigate?: () => void;
}

const menuGroups = [
  {
    title: "Workspace",
    items: [
      {
        label: "Overview",
        path: "/",
        icon: <DashboardRoundedIcon />,
      },
      {
        label: "Discover",
        path: "/discover",
        icon: <ExploreRoundedIcon />,
      },
      {
        label: "My Trips",
        path: "/trips",
        icon: <LuggageRoundedIcon />,
      },
    ],
  },
  {
    title: "Personal",
    items: [
      {
        label: "Saved Places",
        path: "/saved",
        icon: <BookmarkRoundedIcon />,
      },
      {
        label: "Budget",
        path: "/budget",
        icon: <AccountBalanceWalletRoundedIcon />,
      },
    ],
  },
];

function Sidebar({ onNavigate }: SidebarProps) {
  const location = useLocation();

  const isActive = (path: string) => {
    const currentPath = location.pathname;

    if (path === "/discover") {
      return (
        currentPath === "/discover" ||
        currentPath.startsWith("/destinations/")
      );
    }

    if (path === "/") {
      return currentPath === "/";
    }

    return (
      currentPath === path ||
      currentPath.startsWith(`${path}/`)
    );
  };

  const navigationButtonStyles = {
    position: "relative",
    justifyContent: "flex-start",
    width: "100%",
    px: 2,
    py: 1.25,
    minHeight: 46,
    borderRadius: 2.5,
    color: "text.secondary",
    fontWeight: 500,
    fontSize: "0.9rem",
    textTransform: "none",
    transition: "all 0.25s ease",

    "& .MuiButton-startIcon": {
      mr: 1.5,
      transition: "transform 0.25s ease",
    },

    "&:hover": {
      backgroundColor: "rgba(113, 129, 107, 0.09)",
      color: "primary.main",
      "& .MuiButton-startIcon": {
        transform: "translateX(2px)",
      },
    },

    "&.active": {
      backgroundColor: "rgba(113, 129, 107, 0.12)",
      color: "primary.dark",
      fontWeight: 700,

      "&::before": {
        content: '""',
        position: "absolute",
        left: 0,
        top: "22%",
        bottom: "22%",
        width: 3,
        borderRadius: 5,
        backgroundColor: "primary.main",
      },
    },

    "&.active:hover": {
      backgroundColor: "rgba(113, 129, 107, 0.17)",
    },
  } as const;

  return (
    <Box
      component="aside"
      sx={{
        width: "100%",
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "background.paper",
        p: 2.5,
      }}
    >
      {/* Logo */}
      <Stack
        direction="row"
        spacing={1.5}
        sx={{
          mb: 5,
          px: 0.5,
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            width: 44,
            height: 44,
            flexShrink: 0,
            borderRadius: 2.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            background: "linear-gradient(145deg, #82917B, #596C53)",
            boxShadow: "0 5px 12px rgba(89, 108, 83, 0.2)",
          }}
        >
          <FlightTakeoffRoundedIcon sx={{ fontSize: 24 }} />
        </Box>

        <Box>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 800,
              color: "text.primary",
              letterSpacing: -0.8,
              lineHeight: 1.1,
            }}
          >
            Triply
          </Typography>

          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
              letterSpacing: 0.5,
            }}
          >
            Your travel companion
          </Typography>
        </Box>
      </Stack>

      {/* Navigation */}
      <Stack spacing={3} sx={{ flex: 1 }}>
        {menuGroups.map((group) => (
          <Box key={group.title}>
            <Typography
              variant="overline"
              sx={{
                display: "block",
                px: 1.5,
                mb: 1,
                color: "text.secondary",
                fontWeight: 700,
                fontSize: "0.68rem",
                letterSpacing: 1.2,
              }}
            >
              {group.title}
            </Typography>

            <Stack spacing={0.6}>
              {group.items.map((item) => {
                const active = isActive(item.path);

                return (
                  <Button
                    key={item.path}
                    component={NavLink}
                    to={item.path}
                    onClick={onNavigate}
                    className={active ? "active" : ""}
                    startIcon={item.icon}
                    sx={navigationButtonStyles}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Stack>
          </Box>
        ))}
      </Stack>

      {/* Settings */}
      <Divider sx={{ my: 2.5, borderColor: "divider" }} />

      <Button
        component={NavLink}
        to="/settings"
        onClick={onNavigate}
        className={isActive("/settings") ? "active" : ""}
        startIcon={<SettingsRoundedIcon />}
        sx={navigationButtonStyles}
      >
        Settings
      </Button>

      <Typography
        variant="caption"
        sx={{
          mt: 2,
          textAlign: "center",
          color: "text.disabled",
          fontSize: "0.7rem",
        }}
      >
        Plan less. Travel more.
      </Typography>
    </Box>
  );
}

export default Sidebar;
