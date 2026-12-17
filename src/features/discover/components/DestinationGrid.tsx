
import {
  Box,
  Stack,
  Typography,
} from "@mui/material";

import ExploreOffRoundedIcon from "@mui/icons-material/ExploreOffRounded";

import type { Destination } from "../types/destination";
import DestinationCard from "./DestinationCard";

interface DestinationGridProps {
  destinations: Destination[];
}

function DestinationGrid({ destinations }: DestinationGridProps) {
  if (destinations.length === 0) {
    return (
      <Stack
        sx={{
          alignItems: "center",
          justifyContent: "center",
          py: 8,
          px: 2,
          textAlign: "center",
          border: 1,
          borderColor: "divider",
          borderRadius: 3,
          backgroundColor: "background.paper",
        }}
        spacing={1.5}
      >
        <Box
          sx={{
            width: 64,
            height: 64,
            display: "grid",
            placeItems: "center",
            borderRadius: "50%",
            backgroundColor: "action.hover",
            color: "primary.main",
            mb: 1,
          }}
        >
          <ExploreOffRoundedIcon sx={{ fontSize: 32 }} />
        </Box>

        <Typography
          variant="h6"
          sx={{ fontWeight: 700 }}
        >
          No destinations found
        </Typography>

        <Typography
          color="text.secondary"
          variant="body2"
          sx={{ maxWidth: 320 }}
        >
          We couldn't find a place matching your search.
          Try another destination or change your filters.
        </Typography>
      </Stack>
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(3, minmax(0, 1fr))",
        },
        gap: 3,
        "& > *": {
          animation: "destinationFadeUp 0.5s ease both",
        },
        "& > *:nth-of-type(2)": {
          animationDelay: "0.07s",
        },
        "& > *:nth-of-type(3)": {
          animationDelay: "0.14s",
        },
        "& > *:nth-of-type(4)": {
          animationDelay: "0.21s",
        },
        "& > *:nth-of-type(5)": {
          animationDelay: "0.28s",
        },
        "& > *:nth-of-type(6)": {
          animationDelay: "0.35s",
        },
        "@keyframes destinationFadeUp": {
          from: {
            opacity: 0,
            transform: "translateY(14px)",
          },
          to: {
            opacity: 1,
            transform: "translateY(0)",
          },
        },
        "@media (prefers-reduced-motion: reduce)": {
          "& > *": {
            animation: "none",
          },
        },
      }}
    >
      {destinations.map((destination) => (
        <DestinationCard
          key={destination.id}
          destination={destination}
        />
      ))}
    </Box>
  );
}

export default DestinationGrid;
