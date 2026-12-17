
import { Box, Paper, Stack, Typography } from "@mui/material";

import FlightTakeoffRoundedIcon from "@mui/icons-material/FlightTakeoffRounded";
import PublicRoundedIcon from "@mui/icons-material/PublicRounded";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";

import { dashboardStats } from "../data/dashboardData";

const statIcons = [
  FlightTakeoffRoundedIcon,
  ExploreRoundedIcon,
  PublicRoundedIcon,
];

function StatsSection() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          lg: "repeat(3, 1fr)",
        },
        gap: 2.5,
      }}
    >
      {dashboardStats.map((stat, index) => {
        const StatIcon = statIcons[index % statIcons.length];

        return (
          <Paper
            key={stat.id}
            elevation={0}
            className="interactive-card stagger-item"
            sx={{
              p: { xs: 2.5, md: 3 },
              border: 1,
              borderColor: "divider",
              borderRadius: 3.5,
              backgroundColor: "background.paper",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <Stack
              direction="row"
              sx={{alignItems:"center" , justifyContent:"space-between"}}
            >
              <Box>
                <Typography
                  variant="body2"
                  sx={{
                    color: "text.secondary",
                    fontWeight: 500,
                    mb: 1.5,
                  }}
                >
                  {stat.title}
                </Typography>

                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    color: "text.primary",
                    letterSpacing: -1,
                    mb: 1,
                  }}
                >
                  {stat.value}
                </Typography>

                <Typography
                  variant="caption"
                  sx={{ color: "text.secondary" }}
                >
                  {stat.description}
                </Typography>
              </Box>

              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2.5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "primary.main",
                  backgroundColor: "rgba(113,129,107,0.12)",
                  transition: "transform 0.3s ease",
                  ".interactive-card:hover &": {
                    transform: "rotate(-8deg) scale(1.08)",
                  },
                }}
              >
                <StatIcon sx={{ fontSize: 25 }} />
              </Box>
            </Stack>
          </Paper>
        );
      })}
    </Box>
  );
}

export default StatsSection;
