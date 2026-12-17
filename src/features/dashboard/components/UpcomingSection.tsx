
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

import { upcomingTrips } from "../data/dashboardData";

import type { DateFormat } from "../../setting/types/setting";

import { formatDate } from "../../../utils/formatDate";

interface UpcomingTripsProps {
  dateFormat: DateFormat;
}

function UpcomingTrips({ dateFormat }: UpcomingTripsProps) {
  return (
    <Stack spacing={2.5}>
      <Stack
      sx={{alignItems:"center", justifyContent:"space-between"}}
        direction="row"
      >
        <Box>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 800,
              color: "text.primary",
              letterSpacing: -0.5,
            }}
          >
            Upcoming Trips
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              mt: 0.5,
            }}
          >
            Get ready for your next adventures.
          </Typography>
        </Box>
      </Stack>

      <Grid container spacing={2.5}>
        {upcomingTrips.map((trip) => (
          <Grid
            key={trip.id}
            size={{ xs: 12, md: 6 }}
            className="stagger-item"
          >
            <Card
              elevation={0}
              className="interactive-card"
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                height: "100%",
                minHeight: { sm: 190 },
                border: 1,
                borderColor: "divider",
                borderRadius: 3.5,
                overflow: "hidden",
                backgroundColor: "background.paper",
              }}
            >
              <Box
                className="image-zoom"
                sx={{
                  position: "relative",
                  width: { xs: "100%", sm: 155 },
                  height: { xs: 190, sm: "auto" },
                  flexShrink: 0,
                }}
              >
                <CardMedia
                  component="img"
                  image={trip.image}
                  alt={trip.destination}
                  sx={{
                    width: "100%",
                    height: "100%",
                    minHeight: { sm: 190 },
                    objectFit: "cover",
                  }}
                />

                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.15))",
                    pointerEvents: "none",
                  }}
                />
              </Box>

              <CardContent
                sx={{
                  flex: 1,
                  minWidth: 0,
                  p: { xs: 2.5, sm: 3 },
                  "&:last-child": {
                    pb: 3,
                  },
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 1.5,
                }}
              >
                <Stack
                sx={{alignItems:"center" , justifyContent:"space-between"}}
                  direction="row"
                  spacing={1}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 800,
                      color: "text.primary",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {trip.destination}
                  </Typography>

                  <ArrowForwardRoundedIcon
                    sx={{
                      color: "text.disabled",
                      fontSize: 20,
                      transition: "transform 0.25s ease",
                      ".interactive-card:hover &": {
                        transform: "translateX(4px)",
                        color: "primary.main",
                      },
                    }}
                  />
                </Stack>

                <Stack
                  direction="row"
                  sx={{alignItems:"center"}}
                  spacing={0.75}
                >
                  <LocationOnOutlinedIcon
                    sx={{ fontSize: 18, color: "primary.main" }}
                  />

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {trip.country}
                  </Typography>
                </Stack>

                <Stack
                  direction="row"
                  sx={{alignItems:"center"}}
                  spacing={0.75}
                >
                  <CalendarMonthRoundedIcon
                    sx={{ fontSize: 18, color: "primary.main" }}
                  />

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {formatDate(trip.date, dateFormat)}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}

export default UpcomingTrips;
