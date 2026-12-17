
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Chip,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";

import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

import { useNavigate } from "react-router-dom";

import type { Destination } from "../../discover/types/destination";

import { useSavedPlaces } from "../context/SavedPlacesContext";

interface SavedPlaceCardProps {
  destination: Destination;
}

function SavedPlaceCard({ destination }: SavedPlaceCardProps) {
  const navigate = useNavigate();

  const { toggleSavedPlace } = useSavedPlaces();

  const handleRemove = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    toggleSavedPlace(destination.id);
  };

  return (
    <Card
      className="interactive-card"
      onClick={() => navigate(`/destinations/${destination.id}`)}
      sx={{
        height: "100%",
        borderRadius: 3.5,
        overflow: "hidden",
        cursor: "pointer",
        border: 1,
        borderColor: "divider",
        boxShadow: "0 2px 12px rgba(41, 45, 40, 0.03)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Image */}
      <Box
        className="image-zoom"
        sx={{
          position: "relative",
          height: 220,
        }}
      >
        <CardMedia
          component="img"
          image={destination.image}
          alt={destination.name}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        {/* Image Overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.22) 0%, transparent 45%, rgba(0,0,0,0.18) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Continent */}
        <Chip
          label={destination.continent}
          size="small"
          sx={{
            position: "absolute",
            top: 14,
            left: 14,
            backgroundColor: "rgba(255,255,255,0.92)",
            color: "#292D28",
            fontWeight: 600,
            backdropFilter: "blur(8px)",
          }}
        />

        {/* Remove Favorite */}
        <IconButton
          aria-label={`Remove ${destination.name} from saved places`}
          onClick={handleRemove}
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            width: 40,
            height: 40,
            backgroundColor: "#FFFFFF",
            color: "#D96B70",
            boxShadow: "0 3px 12px rgba(0,0,0,0.12)",
            transition: "transform 0.2s ease, background-color 0.2s ease",
            "&:hover": {
              backgroundColor: "#FFFFFF",
              transform: "scale(1.1)",
            },
            "&:active": {
              transform: "scale(0.9)",
            },
          }}
        >
          <FavoriteRoundedIcon />
        </IconButton>
      </Box>

      {/* Content */}
      <CardContent
        sx={{
          p: 2.5,
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 1,
          }}
        >
          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                lineHeight: 1.3,
              }}
            >
              {destination.name}
            </Typography>

            <Stack
              direction="row"
              spacing={0.5}
              sx={{
                alignItems: "center",
                mt: 1,
              }}
            >
              <LocationOnRoundedIcon
                sx={{
                  color: "text.secondary",
                  fontSize: 17,
                }}
              />

              <Typography variant="body2" color="text.secondary">
                {destination.country}
              </Typography>
            </Stack>
          </Box>

          <Stack
            direction="row"
            spacing={0.4}
            sx={{
              alignItems: "center",
              flexShrink: 0,
              pt: 0.3,
            }}
          >
            <StarRoundedIcon
              sx={{
                color: "#E6AD50",
                fontSize: 19,
              }}
            />

            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              {destination.rating}
            </Typography>
          </Stack>
        </Stack>

        <Box sx={{ flexGrow: 1 }} />

        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            mt: 2.5,
            pt: 2,
            borderTop: 1,
            borderColor: "divider",
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: "primary.main",
              fontWeight: 700,
            }}
          >
            View destination
          </Typography>

          <ArrowForwardRoundedIcon
            sx={{
              fontSize: 19,
              color: "primary.main",
              transition: "transform 0.2s ease",
              ".MuiCard-root:hover &": {
                transform: "translateX(4px)",
              },
            }}
          />
        </Stack>
      </CardContent>
    </Card>
  );
}

export default SavedPlaceCard;
