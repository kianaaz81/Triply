
import {
  Box,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";

import type { Destination } from "../types/destination";

interface DestinationHeroProps {
  destination: Destination;
}

function DestinationHero({ destination }: DestinationHeroProps) {
  return (
    <Box
      sx={{
        position: "relative",
        minHeight: { xs: 370, sm: 430, md: 480 },
        display: "flex",
        alignItems: "flex-end",
        overflow: "hidden",
        borderRadius: 4,
        isolation: "isolate",
        backgroundImage: `url(${destination.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          zIndex: -1,
          background:
            "linear-gradient(0deg, rgba(20,29,21,0.88) 0%, rgba(20,29,21,0.45) 45%, rgba(20,29,21,0.08) 100%)",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          width: 300,
          height: 300,
          top: -180,
          right: -100,
          border: "1px solid rgba(255,255,255,0.22)",
          borderRadius: "50%",
          boxShadow:
            "0 0 0 35px rgba(255,255,255,0.04), 0 0 0 70px rgba(255,255,255,0.03)",
          pointerEvents: "none",
        },
      }}
    >
      <Box
        sx={{
          width: "100%",
          p: { xs: 3, sm: 4, md: 5 },
          color: "#fff",
          animation: "destinationHeroIn 0.65s ease both",
          "@keyframes destinationHeroIn": {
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
          label="DESTINATION GUIDE"
          sx={{
            mb: 2.5,
            color: "#fff",
            backgroundColor: "rgba(255,255,255,0.16)",
            border: "1px solid rgba(255,255,255,0.25)",
            backdropFilter: "blur(8px)",
            fontWeight: 700,
            letterSpacing: 1,
            "& .MuiChip-icon": {
              ml: 1,
            },
          }}
        />

        <Typography
          variant="h2"
          sx={{
            fontWeight: 800,
            fontSize: {
              xs: "2.5rem",
              sm: "3.5rem",
              md: "4.5rem",
            },
            lineHeight: 1.1,
            mb: 1.5,
            textShadow: "0 3px 20px rgba(0,0,0,0.2)",
          }}
        >
          {destination.name}
        </Typography>

        <Stack
          direction="row"
          sx={{
            alignItems: "center",
            gap: 0.7,
            mb: 3,
          }}
        >
          <LocationOnRoundedIcon
            sx={{ fontSize: 21, color: "#D8BFA3" }}
          />

          <Typography
            sx={{
              color: "rgba(255,255,255,0.9)",
              fontSize: { xs: "0.95rem", sm: "1.05rem" },
            }}
          >
            {destination.country}
          </Typography>
        </Stack>

        <Stack
          direction="row"
          useFlexGap
          sx={{ gap: 1.2 , flexWrap:"wrap" }}
        >
          <Chip
            icon={
              <StarRoundedIcon
                sx={{ color: "#E6AD50 !important" }}
              />
            }
            label={`${destination.rating.toFixed(1)} Rating`}
            sx={{
              color: "#fff",
              backgroundColor: "rgba(255,255,255,0.16)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.2)",
              fontWeight: 600,
              "& .MuiChip-icon": {
                ml: 1,
              },
            }}
          />

          <Chip
            label={destination.continent}
            sx={{
              color: "#fff",
              backgroundColor: "rgba(255,255,255,0.16)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.2)",
              fontWeight: 600,
            }}
          />

          <Chip
            label={`${destination.budget} Budget`}
            sx={{
              color: "#fff",
              backgroundColor: "rgba(255,255,255,0.16)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.2)",
              fontWeight: 600,
            }}
          />
        </Stack>
      </Box>
    </Box>
  );
}

export default DestinationHero;
