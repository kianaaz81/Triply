
import {
  Box,
  Button,
  Chip,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import PublicRoundedIcon from "@mui/icons-material/PublicRounded";
import WalletRoundedIcon from "@mui/icons-material/WalletRounded";
import TravelExploreRoundedIcon from "@mui/icons-material/TravelExploreRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";

import { useNavigate, useParams } from "react-router-dom";

import DestinationHero from "./components/DestinationHero";
import { destinations } from "./data/destinatinData";

function DestinationDetailsPage() {
  const { destinationId } = useParams();
  const navigate = useNavigate();

  const destination = destinations.find(
    (item) => item.id === Number(destinationId),
  );

  if (!destination) {
    return (
      <Stack
        spacing={2}
        sx={{
          alignItems: "center",
          justifyContent: "center",
          py: 10,
          textAlign: "center",
        }}
      >
        <TravelExploreRoundedIcon
          sx={{ fontSize: 56, color: "primary.main" }}
        />

        <Typography variant="h4" sx={{ fontWeight: 800 }}>
          Destination not found
        </Typography>

        <Typography color="text.secondary">
          This destination may have been moved or is no longer available.
        </Typography>

        <Button
          variant="contained"
          onClick={() => navigate("/discover")}
          endIcon={<ArrowForwardRoundedIcon />}
          sx={{ mt: 1 }}
        >
          Back to Discover
        </Button>
      </Stack>
    );
  }

  return (
    <Stack spacing={4} className="page-transition">
      {/* Back Button */}
      <Box>
        <Button
          startIcon={<ArrowBackRoundedIcon />}
          onClick={() => navigate("/discover")}
          sx={{
            color: "text.secondary",
            fontWeight: 600,
            "&:hover": {
              color: "primary.main",
              backgroundColor: "action.hover",
            },
          }}
        >
          Back to Discover
        </Button>
      </Box>

      {/* Hero */}
      <DestinationHero destination={destination} />

      {/* Main Content */}
      <Grid container spacing={3.5}>
        {/* About */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Stack spacing={3}>
            <Box>
              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  gap: 1,
                  mb: 1,
                }}
              >
                <TravelExploreRoundedIcon
                  sx={{ color: "primary.main" }}
                />

                <Typography
                  variant="overline"
                  sx={{
                    color: "primary.main",
                    fontWeight: 700,
                    letterSpacing: 1.5,
                  }}
                >
                  GET TO KNOW THE PLACE
                </Typography>
              </Stack>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  mb: 1.5,
                  fontSize: { xs: "1.65rem", sm: "2rem" },
                }}
              >
                About {destination.name}
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  lineHeight: 2,
                  maxWidth: 720,
                }}
              >
                {destination.description}
              </Typography>
            </Box>

            <Divider />

            {/* Inspiration Card */}
            <Paper
              elevation={0}
              sx={{
                position: "relative",
                overflow: "hidden",
                p: { xs: 2.5, sm: 3.5 },
                borderRadius: 3,
                border: 1,
                borderColor: "divider",
                backgroundColor: "secondary.light",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  width: 180,
                  height: 180,
                  right: -65,
                  bottom: -100,
                  borderRadius: "50%",
                  border: "1px solid rgba(79,96,74,0.18)",
                  boxShadow:
                    "0 0 0 25px rgba(79,96,74,0.04), 0 0 0 50px rgba(79,96,74,0.03)",
                  pointerEvents: "none",
                },
              }}
            >
              <Stack
                direction="row"
                sx={{
                  alignItems: "flex-start",
                  gap: 2,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <Box
                  sx={{
                    width: 46,
                    height: 46,
                    flexShrink: 0,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 2,
                    backgroundColor: "rgba(255,255,255,0.65)",
                    color: "primary.dark",
                  }}
                >
                  <FavoriteBorderRoundedIcon />
                </Box>

                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 800,
                      mb: 1,
                    }}
                  >
                    Your next favorite place?
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      color: "text.secondary",
                      lineHeight: 1.8,
                      maxWidth: 520,
                    }}
                  >
                    Every destination has a story waiting to be discovered.
                    Make {destination.name} part of your next travel adventure.
                  </Typography>
                </Box>
              </Stack>
            </Paper>

            {/* Bottom CTA */}
            <Box
              sx={{
                p: { xs: 2.5, sm: 3 },
                borderRadius: 3,
                backgroundColor: "primary.main",
                color: "#fff",
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "space-between",
                gap: 2,
              }}
            >
              <Box>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, mb: 0.5 }}
                >
                  Ready to explore?
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255,255,255,0.8)" }}
                >
                  Start planning your journey to {destination.name}.
                </Typography>
              </Box>

              <Button
                variant="contained"
                endIcon={<ArrowForwardRoundedIcon />}
                onClick={() => navigate("/trips")}
                className="interactive-button"
                sx={{
                  flexShrink: 0,
                  color: "primary.dark",
                  backgroundColor: "#fff",
                  "&:hover": {
                    backgroundColor: "#F5F2EA",
                  },
                }}
              >
                Plan a Trip
              </Button>
            </Box>
          </Stack>
        </Grid>

        {/* Overview */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              border: 1,
              borderColor: "divider",
              borderRadius: 3,
              backgroundColor: "background.paper",
              position: { md: "sticky" },
              top: 24,
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                mb: 0.5,
              }}
            >
              Travel Snapshot
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 3 }}
            >
              A quick overview of your destination.
            </Typography>

            <Stack spacing={2.5}>
              {/* Rating */}
              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Stack
                  direction="row"
                  sx={{ alignItems: "center", gap: 1 }}
                >
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: 2,
                      backgroundColor: "secondary.light",
                      color: "#B58B42",
                    }}
                  >
                    <StarRoundedIcon />
                  </Box>

                  <Typography variant="body2" color="text.secondary">
                    Rating
                  </Typography>
                </Stack>

                <Typography sx={{ fontWeight: 800 }}>
                  {destination.rating.toFixed(1)} / 5
                </Typography>
              </Stack>

              <Divider />

              {/* Continent */}
              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1,
                }}
              >
                <Stack
                  direction="row"
                  sx={{ alignItems: "center", gap: 1 }}
                >
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: 2,
                      backgroundColor: "action.hover",
                      color: "primary.main",
                    }}
                  >
                    <PublicRoundedIcon />
                  </Box>

                  <Typography variant="body2" color="text.secondary">
                    Continent
                  </Typography>
                </Stack>

                <Typography sx={{ fontWeight: 700 }}>
                  {destination.continent}
                </Typography>
              </Stack>

              <Divider />

              {/* Budget */}
              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1,
                }}
              >
                <Stack
                  direction="row"
                  sx={{ alignItems: "center", gap: 1 }}
                >
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: 2,
                      backgroundColor: "action.hover",
                      color: "primary.main",
                    }}
                  >
                    <WalletRoundedIcon />
                  </Box>

                  <Typography variant="body2" color="text.secondary">
                    Budget
                  </Typography>
                </Stack>

                <Chip
                  label={destination.budget}
                  size="small"
                  color="primary"
                  variant="outlined"
                  sx={{ fontWeight: 700 }}
                />
              </Stack>

              <Divider />

              {/* Country */}
              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  Country
                </Typography>

                <Typography sx={{ fontWeight: 700 }}>
                  {destination.country}
                </Typography>
              </Stack>
            </Stack>

            <Button
              fullWidth
              variant="outlined"
              endIcon={<ArrowForwardRoundedIcon />}
              onClick={() => navigate("/trips")}
              sx={{
                mt: 3,
                py: 1.2,
                borderRadius: 2,
                fontWeight: 700,
              }}
            >
              View My Trips
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Stack>
  );
}

export default DestinationDetailsPage;
