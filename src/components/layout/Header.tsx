
import {
  AppBar,
  Box,
  IconButton,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";

import FlightTakeoffRoundedIcon from "@mui/icons-material/FlightTakeoffRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";

import NotificationMenu from "./NotificationMenu";
import UserMenu from "./UserMenu";

interface HeaderProps {
  onMenuClick: () => void;
}

function Header({ onMenuClick }: HeaderProps) {
  return (
    <AppBar
      position="static"
      color="inherit"
      elevation={0}
      sx={{
        backgroundColor: "background.paper",
        borderBottom: 1,
        borderColor: "divider",
        flexShrink: 0,
      }}
    >
      <Toolbar
        sx={{
          minHeight: "72px !important",
          px: { xs: 2, sm: 2.5, md: 3, lg: 4 },
          gap: 2,
        }}
      >
        {/* Mobile Menu */}
        <IconButton
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          sx={{
            display: { xs: "inline-flex", md: "none" },
            color: "text.primary",
            borderRadius: 2,
            "&:hover": {
              backgroundColor: "action.hover",
            },
          }}
        >
          <MenuRoundedIcon />
        </IconButton>

        {/* Brand */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Box
            sx={{
              width: 38,
              height: 38,
              display: { xs: "none", sm: "flex" },
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 2.5,
              color: "primary.main",
              backgroundColor: "rgba(113, 129, 107, 0.12)",
            }}
          >
            <FlightTakeoffRoundedIcon sx={{ fontSize: 22 }} />
          </Box>

          <Box>
            <Typography
              sx={{
                fontSize: { xs: "0.95rem", sm: "1rem" },
                fontWeight: 700,
                color: "text.primary",
                lineHeight: 1.3,
              }}
            >
              Explore your next journey
            </Typography>

            <Typography
              variant="caption"
              sx={{
                display: { xs: "none", sm: "block" },
                color: "text.secondary",
              }}
            >
              Make every trip memorable.
            </Typography>
          </Box>
        </Box>

        {/* Actions */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 0.5, sm: 1.5 },
          }}
        >
          <Tooltip title="Notifications">
            <Box>
              <NotificationMenu />
            </Box>
          </Tooltip>

          <UserMenu />
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
