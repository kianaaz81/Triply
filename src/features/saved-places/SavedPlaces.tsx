
import {
  Box,
  Button,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import TravelExploreRoundedIcon from "@mui/icons-material/TravelExploreRounded";

import { useNavigate } from "react-router-dom";

import { useSavedPlaces } from "./context/SavedPlacesContext";
import { destinations } from "../discover/data/destinatinData";
import SavedPlaceCard from "./components/SavedPlacesCard";

function SavedPlacesPage() {
  const navigate = useNavigate();

  const { savedIds } = useSavedPlaces();

  const savedPlaces = destinations.filter((destination) =>
    savedIds.includes(destination.id)
  );

  return (
    <Box className="page-transition">
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          mb: 4,
          gap: 2,
        }}
      >
        <Box>
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center", mb: 1 }}
          >
            <FavoriteRoundedIcon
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
              YOUR COLLECTION
            </Typography>
          </Stack>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              letterSpacing: -1,
              mb: 1,
            }}
          >
            Saved Places
          </Typography>

          <Typography color="text.secondary">
            Keep the destinations you love close to your next adventure.
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            px: 2.5,
            py: 1.5,
            borderRadius: 3,
            border: 1,
            borderColor: "divider",
            backgroundColor: "background.paper",
            minWidth: 130,
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                backgroundColor: "secondary.light",
                color: "primary.dark",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FavoriteRoundedIcon />
            </Box>

            <Box>
              <Typography
                variant="h5"
                sx={{ fontWeight: 800, lineHeight: 1.1 }}
              >
                {savedPlaces.length}
              </Typography>

              <Typography variant="caption" color="text.secondary">
                Saved places
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Stack>

      {/* Collection Intro */}
      {savedPlaces.length > 0 && (
        <Box
          sx={{
            mb: 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Your travel wishlist
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {savedPlaces.length}{" "}
            {savedPlaces.length === 1 ? "destination" : "destinations"}
          </Typography>
        </Box>
      )}

      {/* Empty State */}
      {savedPlaces.length === 0 ? (
        <Paper
          elevation={0}
          sx={{
            minHeight: 390,
            p: { xs: 3, md: 6 },
            borderRadius: 4,
            border: 1,
            borderColor: "divider",
            backgroundColor: "background.paper",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <Box
            sx={{
              width: 90,
              height: 90,
              borderRadius: "50%",
              backgroundColor: "secondary.light",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mb: 3,
            }}
          >
            <TravelExploreRoundedIcon
              sx={{
                fontSize: 44,
                color: "primary.dark",
              }}
            />
          </Box>

          <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
            Your collection is waiting!
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              maxWidth: 370,
              lineHeight: 1.8,
              mb: 3,
            }}
          >
            You haven't saved any destinations yet. Start exploring and
            collect the places you'd love to visit.
          </Typography>

          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForwardRoundedIcon />}
            onClick={() => navigate("/discover")}
            className="interactive-button"
            sx={{
              px: 3,
              py: 1.3,
              borderRadius: 2.5,
              textTransform: "none",
              fontWeight: 700,
            }}
          >
            Explore Destinations
          </Button>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {savedPlaces.map((destination, index) => (
            <Grid
              key={destination.id}
              size={{ xs: 12, sm: 6, lg: 4 }}
              className="stagger-item"
              sx={{
                animationDelay: `${index * 0.08}s`,
              }}
            >
              <SavedPlaceCard destination={destination} />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Bottom CTA */}
      {savedPlaces.length > 0 && (
        <Paper
          elevation={0}
          sx={{
            mt: 5,
            p: { xs: 2.5, md: 3 },
            borderRadius: 3,
            backgroundColor: "secondary.light",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <ExploreRoundedIcon
              sx={{ fontSize: 30, color: "primary.dark" }}
            />

            <Box>
              <Typography sx={{ fontWeight: 700 }}>
                Still dreaming of somewhere new?
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Discover more destinations for your collection.
              </Typography>
            </Box>
          </Stack>

          <Button
            variant="outlined"
            onClick={() => navigate("/discover")}
            endIcon={<ArrowForwardRoundedIcon />}
            sx={{
              borderRadius: 2,
              borderColor: "primary.main",
              color: "primary.dark",
              fontWeight: 700,
              textTransform: "none",
              "&:hover": {
                borderColor: "primary.dark",
                backgroundColor: "rgba(113, 129, 107, 0.08)",
              },
            }}
          >
            Discover More
          </Button>
        </Paper>
      )}
    </Box>
  );
}

export default SavedPlacesPage;
