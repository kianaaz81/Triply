
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Chip,
  IconButton,
  Rating,
  Stack,
  Typography,
} from "@mui/material";

import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";

import { useNavigate } from "react-router-dom";

import type { Destination } from "../types/destination";
import { useSavedPlaces } from "../../saved-places/context/SavedPlacesContext";

interface DestinationCardProps {
  destination: Destination;
}

function DestinationCard({ destination }: DestinationCardProps) {
  const navigate = useNavigate();
  const { isSaved, toggleSavedPlace } = useSavedPlaces();

  const saved = isSaved(destination.id);

  return (
    <Card
      elevation={0}
      onClick={() => navigate(`/destinations/${destination.id}`)}
      sx={{
        height: "100%",
        overflow: "hidden",
        borderRadius: 3,
        border: 1,
        borderColor: "divider",
        cursor: "pointer",
        backgroundColor: "background.paper",
        transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 16px 35px rgba(41,45,40,0.09)",
          borderColor: "primary.light",
          "& .destination-image": {
            transform: "scale(1.07)",
          },
          "& .destination-arrow": {
            opacity: 1,
            transform: "translate(0, 0)",
          },
        },
      }}
    >
      {/* Image */}
      <Box
        sx={{
          position: "relative",
          height: 210,
          overflow: "hidden",
          backgroundColor: "action.hover",
        }}
      >
        <CardMedia
          component="img"
          image={destination.image}
          alt={destination.name}
          className="destination-image"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.7s cubic-bezier(0.2, 0.7, 0.3, 1)",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, transparent 35%, rgba(0,0,0,0.12) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Budget */}
        <Chip
          label={destination.budget}
          size="small"
          sx={{
            position: "absolute",
            top: 14,
            left: 14,
            zIndex: 1,
            color: "text.primary",
            backgroundColor: "rgba(255,255,255,0.94)",
            backdropFilter: "blur(8px)",
            fontWeight: 700,
            boxShadow: "0 3px 12px rgba(0,0,0,0.08)",
          }}
        />

        {/* Favorite */}
        <IconButton
          aria-label={saved ? "Remove from saved places" : "Save destination"}
          onClick={(event) => {
            event.stopPropagation();
            toggleSavedPlace(destination.id);
          }}
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 2,
            width: 38,
            height: 38,
            color: saved ? "#D96B70" : "#555",
            backgroundColor: "rgba(255,255,255,0.94)",
            backdropFilter: "blur(8px)",
            boxShadow: "0 3px 12px rgba(0,0,0,0.1)",
            transition: "transform 0.2s ease, color 0.2s ease",
            "&:hover": {
              backgroundColor: "#fff",
              transform: "scale(1.12)",
            },
          }}
        >
          {saved ? (
            <FavoriteRoundedIcon />
          ) : (
            <FavoriteBorderRoundedIcon />
          )}
        </IconButton>
      </Box>

      {/* Content */}
      <CardContent
        sx={{
          p: 2.5,
          "&:last-child": {
            pb: 2.5,
          },
        }}
      >
        <Stack spacing={1.8}>
          <Box>
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1,
                mb: 0.7,
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  fontSize: "1.1rem",
                }}
              >
                {destination.name}
              </Typography>

              <ArrowOutwardRoundedIcon
                className="destination-arrow"
                sx={{
                  color: "primary.main",
                  fontSize: 20,
                  opacity: 0,
                  transform: "translate(-4px, 4px)",
                  transition: "all 0.25s ease",
                }}
              />
            </Stack>

            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                gap: 0.5,
              }}
            >
              <LocationOnRoundedIcon
                sx={{
                  fontSize: 16,
                  color: "text.secondary",
                }}
              />
              <Typography
                variant="body2"
                color="text.secondary"
              >
                {destination.country}
              </Typography>
            </Stack>
          </Box>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              minHeight: 40,
              lineHeight: 1.6,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {destination.description}
          </Typography>

          <Box
            sx={{
              pt: 1.5,
              borderTop: 1,
              borderColor: "divider",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
            }}
          >
            <Chip
              label={destination.continent}
              size="small"
              variant="outlined"
              sx={{
                borderColor: "divider",
                color: "text.secondary",
                fontWeight: 500,
              }}
            />

            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                gap: 0.5,
              }}
            >
              <Rating
                value={destination.rating}
                precision={0.1}
                readOnly
                size="small"
              />
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 700,
                  color: "text.primary",
                }}
              >
                {destination.rating.toFixed(1)}
              </Typography>
            </Stack>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default DestinationCard;
