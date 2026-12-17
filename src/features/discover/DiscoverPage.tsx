
import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";
import PublicRoundedIcon from "@mui/icons-material/PublicRounded";

import { useNavigate } from "react-router-dom";

import type { Continent } from "./types/destination";
import DiscoverFilters from "./components/DiscoverFilter";
import DestinationGrid from "./components/DestinationGrid";
import { destinations } from "./data/destinatinData";

function DiscoverPage() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [continent, setContinent] = useState<Continent | "All">("All");

  const featuredDestination = destinations.find(
    (destination) => destination.name === "Bali",
  ) ?? destinations[0];

  const filteredDestinations = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return destinations.filter((destination) => {
      const matchesSearch =
        destination.name.toLowerCase().includes(searchValue) ||
        destination.country.toLowerCase().includes(searchValue);

      const matchesContinent =
        continent === "All" || destination.continent === continent;

      return matchesSearch && matchesContinent;
    });
  }, [search, continent]);

  const handleClearFilters = () => {
    setSearch("");
    setContinent("All");
  };

  return (
    <Stack spacing={4} className="page-transition">
      {/* Hero Section */}
      <Box
        sx={{
          position: "relative",
          minHeight: { xs: 360, md: 410 },
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          borderRadius: 4,
          backgroundImage: `url(${featuredDestination.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center 55%",
          isolation: "isolate",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            zIndex: -1,
            background:
              "linear-gradient(90deg, rgba(28, 38, 29, 0.88) 0%, rgba(28, 38, 29, 0.62) 48%, rgba(28, 38, 29, 0.12) 100%)",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            width: 280,
            height: 280,
            right: { xs: -130, md: 70 },
            bottom: -180,
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: "50%",
            boxShadow: "0 0 0 35px rgba(255,255,255,0.04), 0 0 0 70px rgba(255,255,255,0.03)",
            pointerEvents: "none",
          },
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: 650,
            p: { xs: 3, sm: 5, md: 6 },
            color: "#fff",
            animation: "discoverHeroIn 0.7s ease both",
            "@keyframes discoverHeroIn": {
              from: {
                opacity: 0,
                transform: "translateY(18px)",
              },
              to: {
                opacity: 1,
                transform: "translateY(0)",
              },
            },
          }}
        >
          <Chip
            icon={
              <ExploreRoundedIcon
                sx={{ color: "inherit !important" }}
              />
            }
            label="EXPLORE THE WORLD"
            sx={{
              mb: 2.5,
              color: "#fff",
              backgroundColor: "rgba(255,255,255,0.16)",
              border: "1px solid rgba(255,255,255,0.24)",
              backdropFilter: "blur(8px)",
              fontWeight: 600,
              letterSpacing: 1,
              "& .MuiChip-icon": {
                ml: 1,
              },
            }}
          />

          <Typography
            variant="h2"
            sx={{
              maxWidth: 560,
              fontSize: { xs: "2.2rem", sm: "2.8rem", md: "3.4rem" },
              lineHeight: 1.15,
              fontWeight: 800,
              mb: 2,
            }}
          >
            Find your next
            <Box
              component="span"
              sx={{
                display: "block",
                color: "#D8BFA3",
              }}
            >
              beautiful escape.
            </Box>
          </Typography>

          <Typography
            sx={{
              maxWidth: 430,
              color: "rgba(255,255,255,0.82)",
              lineHeight: 1.8,
              mb: 3.5,
              fontSize: { xs: "0.9rem", sm: "1rem" },
            }}
          >
            From peaceful nature retreats to vibrant cities,
            discover places that make every journey memorable.
          </Typography>

          <Button
            variant="contained"
            endIcon={<ArrowForwardRoundedIcon />}
            onClick={() => navigate(`/destinations/${featuredDestination.id}`)}
            className="interactive-button"
            sx={{
              px: 3,
              py: 1.3,
              borderRadius: 2.5,
              color: "#fff",
              backgroundColor: "primary.main",
              "&:hover": {
                backgroundColor: "primary.dark",
              },
            }}
          >
            Explore {featuredDestination.name}
          </Button>
        </Box>
      </Box>

      {/* Page Intro */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{
          alignItems: { xs: "flex-start", sm: "flex-end" },
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box>
          <Stack
            direction="row"
            sx={{ alignItems: "center", gap: 1, mb: 1 }}
          >
            <PublicRoundedIcon
              sx={{ color: "primary.main", fontSize: 22 }}
            />
            <Typography
              variant="overline"
              sx={{
                color: "primary.main",
                fontWeight: 700,
                letterSpacing: 1.5,
              }}
            >
              YOUR NEXT JOURNEY
            </Typography>
          </Stack>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              mb: 0.8,
              fontSize: { xs: "1.65rem", sm: "2rem" },
            }}
          >
            Discover Destinations
          </Typography>

          <Typography color="text.secondary">
            Find a place that feels like your kind of adventure.
          </Typography>
        </Box>

        <Chip
          label={`${destinations.length} destinations to explore`}
          variant="outlined"
          sx={{
            borderColor: "divider",
            color: "text.secondary",
            fontWeight: 600,
            backgroundColor: "background.paper",
          }}
        />
      </Stack>

      {/* Filters */}
      <DiscoverFilters
        search={search}
        continent={continent}
        onSearchChange={setSearch}
        onContinentChange={setContinent}
      />

      {/* Results */}
      <Box>
        <Stack
          direction="row"
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2.5,
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
          >
            Showing{" "}
            <Box
              component="span"
              sx={{ color: "text.primary", fontWeight: 700 }}
            >
              {filteredDestinations.length}
            </Box>{" "}
            destinations
          </Typography>

          {(search || continent !== "All") && (
            <Button
              size="small"
              color="primary"
              onClick={handleClearFilters}
              sx={{ fontWeight: 600 }}
            >
              Clear filters
            </Button>
          )}
        </Stack>

        <DestinationGrid destinations={filteredDestinations} />
      </Box>
    </Stack>
  );
}

export default DiscoverPage;
