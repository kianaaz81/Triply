
import { useState } from "react";
import { Box, Drawer } from "@mui/material";
import { Outlet, useLocation } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";

function MainLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const handleCloseMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <Box
      sx={{
        display: "flex",
        width: "100%",
        height: "100dvh",
        overflow: "hidden",
        backgroundColor: "background.default",
      }}
    >
      {/* Desktop Sidebar */}
      <Box
        sx={{
          display: { xs: "none", md: "block" },
          width: 260,
          flexShrink: 0,
          height: "100%",
          overflowY: "auto",
          overflowX: "hidden",
          borderRight: 1,
          borderColor: "divider",
          backgroundColor: "background.paper",
        }}
      >
        <Sidebar />
      </Box>

      {/* Mobile Sidebar */}
      <Drawer
        anchor="left"
        open={mobileMenuOpen}
        onClose={handleCloseMenu}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: 260,
            border: 0,
            backgroundColor: "background.paper",
          },
        }}
      >
        <Sidebar onNavigate={handleCloseMenu} />
      </Drawer>

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <Header onMenuClick={() => setMobileMenuOpen(true)} />

        <Box
          component="main"
          sx={{
            flex: 1,
            minHeight: 0,
            overflowY: "auto",
            overflowX: "hidden",
            p: {
              xs: 2,
              sm: 2.5,
              md: 3,
              lg: 4,
            },
            backgroundColor: "background.default",
            scrollBehavior: "smooth",
            "&::-webkit-scrollbar": {
              width: 7,
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "rgba(113, 129, 107, 0.3)",
              borderRadius: 10,
            },
          }}
        >
          <Box
            key={location.pathname}
            className="page-transition"
            sx={{
              width: "100%",
              maxWidth: 1600,
              mx: "auto",
            }}
          >
            <Outlet />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default MainLayout;
