
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Avatar,
  Box,
  Divider,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";

import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { useSettings } from "../../features/setting/context/SettingsContext";


function UserMenu() {
  const navigate = useNavigate();
  const { settings } = useSettings();

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const open = Boolean(anchorEl);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSettings = () => {
    handleClose();
    navigate("/settings");
  };

  const handleLogout = () => {
    handleClose();

    // There is no authentication system yet.
    // This action is only a placeholder.
    console.info("Logout will be implemented with authentication.");
  };

  return (
    <>
      <Box
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setAnchorEl(event.currentTarget);
          }
        }}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          cursor: "pointer",
          borderRadius: 2.5,
          p: 0.5,
          "&:hover": {
            backgroundColor: "action.hover",
          },
        }}
      >
        <Avatar
          sx={{
            width: 38,
            height: 38,
            backgroundColor: "primary.main",
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          {settings.profile.name.charAt(0).toUpperCase()}
        </Avatar>

        <Box sx={{ display: { xs: "none", sm: "block" } }}>
          <Typography variant="body2" sx={{ fontWeight: 700 }}>
            {settings.profile.name}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            Traveler
          </Typography>
        </Box>

        <KeyboardArrowDownRoundedIcon
          sx={{
            fontSize: 20,
            color: "text.secondary",
            display: { xs: "none", sm: "block" },
          }}
        />
      </Box>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        slotProps={{
          paper: {
            sx: {
              width: 230,
              mt: 1.5,
              borderRadius: 3,
              border: 1,
              borderColor: "divider",
              boxShadow: 4,
            },
          },
        }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            {settings.profile.name}
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", overflowWrap: "anywhere" }}
          >
            {settings.profile.email}
          </Typography>
        </Box>

        <Divider />

        <MenuItem onClick={handleSettings} sx={{ gap: 1.5, py: 1.3 }}>
          <SettingsOutlinedIcon fontSize="small" />
          <Typography variant="body2">Settings</Typography>
        </MenuItem>

        <MenuItem
          onClick={handleLogout}
          sx={{
            gap: 1.5,
            py: 1.3,
            color: "error.main",
          }}
        >
          <LogoutRoundedIcon fontSize="small" />
          <Typography variant="body2">Logout</Typography>
        </MenuItem>
      </Menu>
    </>
  );
}

export default UserMenu;
