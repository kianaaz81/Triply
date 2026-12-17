
import { useState } from "react";

import {
  Badge,
  Box,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Typography,
  Button,
} from "@mui/material";

import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import LuggageRoundedIcon from "@mui/icons-material/LuggageRounded";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";

interface Notification {
  id: number;
  title: string;
  description: string;
  date: string;
  read: boolean;
  type: "trip" | "budget" | "destination";
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "Upcoming trip",
    description: "Your trip to Paris is coming soon.",
    date: "2 hours ago",
    read: false,
    type: "trip",
  },
  {
    id: 2,
    title: "Budget reminder",
    description: "Your Kyoto trip budget is almost reached.",
    date: "Yesterday",
    read: false,
    type: "budget",
  },
  {
    id: 3,
    title: "New destination",
    description: "Explore beautiful destinations in Bali.",
    date: "2 days ago",
    read: true,
    type: "destination",
  },
];

function NotificationMenu() {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [notifications, setNotifications] = useState(
    initialNotifications
  );

  const open = Boolean(anchorEl);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMarkAsRead = (id: number) => {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((current) =>
      current.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const getNotificationIcon = (type: Notification["type"]) => {
    switch (type) {
      case "trip":
        return <LuggageRoundedIcon color="primary" />;

      case "budget":
        return <AccountBalanceWalletRoundedIcon color="primary" />;

      case "destination":
        return <PlaceOutlinedIcon color="primary" />;
    }
  };

  return (
    <>
      <IconButton
        onClick={handleOpen}
        aria-label="Open notifications"
        sx={{
          width: 42,
          height: 42,
          color: "text.primary",
          border: 1,
          borderColor: "divider",
          borderRadius: 2.5,
        }}
      >
        <Badge badgeContent={unreadCount} color="error">
          <NotificationsNoneRoundedIcon />
        </Badge>
      </IconButton>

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
              width: 360,
              maxWidth: "calc(100vw - 32px)",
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
          <Stack
            direction="row"
            sx={{alignItems:"center" , justifyContent:"space-between"}}
          >
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              Notifications
            </Typography>

            {unreadCount > 0 && (
              <Button
                size="small"
                onClick={handleMarkAllAsRead}
              >
                Mark all as read
              </Button>
            )}
          </Stack>

          <Typography variant="caption" color="text.secondary">
            You have {unreadCount} unread notifications.
          </Typography>
        </Box>

        <Divider />

        {notifications.length === 0 ? (
          <Box sx={{ py: 5, textAlign: "center" }}>
            <Typography color="text.secondary">
              You're all caught up!
            </Typography>
          </Box>
        ) : (
          <Box sx={{ maxHeight: 360, overflowY: "auto" }}>
            {notifications.map((notification) => (
              <MenuItem
                key={notification.id}
                onClick={() => handleMarkAsRead(notification.id)}
                sx={{
                  whiteSpace: "normal",
                  alignItems: "flex-start",
                  gap: 1.5,
                  py: 1.5,
                  backgroundColor: notification.read
                    ? "transparent"
                    : "action.hover",
                }}
              >
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: 2,
                    backgroundColor: "background.default",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {getNotificationIcon(notification.type)}
                </Box>

                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: notification.read ? 400 : 700 }}
                  >
                    {notification.title}
                  </Typography>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: "block", mt: 0.5 }}
                  >
                    {notification.description}
                  </Typography>

                  <Typography
                    variant="caption"
                    color="text.disabled"
                    sx={{ display: "block", mt: 0.5 }}
                  >
                    {notification.date}
                  </Typography>
                </Box>

                {!notification.read && (
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      backgroundColor: "primary.main",
                      mt: 1,
                      flexShrink: 0,
                    }}
                  />
                )}
              </MenuItem>
            ))}
          </Box>
        )}
      </Menu>
    </>
  );
}

export default NotificationMenu;
