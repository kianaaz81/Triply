
import {
  Box,
  Card,
  CardContent,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import FlightTakeoffRoundedIcon from "@mui/icons-material/FlightTakeoffRounded";
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";

import type { Trip } from "../types/trip";
import type { Currency } from "../../setting/types/setting";

import { formatCurrency } from "../../../utils/formatCurrency";

interface TripsStatsProps {
  trips: Trip[];
  currency: Currency;
}

function TripsStats({ trips, currency }: TripsStatsProps) {
  const totalBudget = trips.reduce(
    (total, trip) => total + trip.budget,
    0,
  );

  const stats = [
    {
      title: "Total Trips",
      value: trips.length.toString(),
      icon: <FlightTakeoffRoundedIcon />,
      description: "All your travel plans",
    },
    {
      title: "Upcoming Trips",
      value: trips
        .filter((trip) => trip.status === "Upcoming")
        .length.toString(),
      icon: <EventAvailableRoundedIcon />,
      description: "Journeys ahead",
    },
    {
      title: "Completed Trips",
      value: trips
        .filter((trip) => trip.status === "Completed")
        .length.toString(),
      icon: <CheckCircleRoundedIcon />,
      description: "Memories made",
    },
    {
      title: "Total Budget",
      value: formatCurrency(totalBudget, currency),
      icon: <AccountBalanceWalletRoundedIcon />,
      description: "Across all your trips",
    },
  ];

  return (
    <Grid container spacing={2}>
      {stats.map((stat, index) => (
        <Grid
          key={stat.title}
          size={{ xs: 6, md: 3 }}
        >
          <Card
            elevation={0}
            className="interactive-card"
            sx={{
              height: "100%",
              border: 1,
              borderColor: "divider",
              borderRadius: 3,
              animation: "statsFadeUp 0.45s ease both",
              animationDelay: `${index * 0.08}s`,
              "@keyframes statsFadeUp": {
                from: {
                  opacity: 0,
                  transform: "translateY(12px)",
                },
                to: {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              },
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
              },
            }}
          >
            <CardContent
              sx={{
                p: { xs: 1.8, sm: 2.5 },
                "&:last-child": {
                  pb: { xs: 1.8, sm: 2.5 },
                },
              }}
            >
              <Stack
                direction="row"
                sx={{
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: 1,
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      fontWeight: 500,
                      fontSize: { xs: "0.72rem", sm: "0.85rem" },
                    }}
                  >
                    {stat.title}
                  </Typography>

                  <Typography
                    variant="h4"
                    sx={{
                      mt: 1.2,
                      fontWeight: 800,
                      fontSize: {
                        xs: "1.4rem",
                        sm: stat.title === "Total Budget"
                          ? "1.5rem"
                          : "2rem",
                      },
                      overflowWrap: "anywhere",
                    }}
                  >
                    {stat.value}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: { xs: 36, sm: 44 },
                    height: { xs: 36, sm: 44 },
                    flexShrink: 0,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 2,
                    color: "primary.dark",
                    backgroundColor: "secondary.light",
                    "& svg": {
                      fontSize: { xs: 20, sm: 24 },
                    },
                  }}
                >
                  {stat.icon}
                </Box>
              </Stack>

              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  display: "block",
                  mt: 1.5,
                }}
              >
                {stat.description}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default TripsStats;
