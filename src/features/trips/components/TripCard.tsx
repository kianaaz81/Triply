
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";

import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";

import { useNavigate } from "react-router-dom";

import type { Trip } from "../types/trip";
import type {
  Currency,
  DateFormat,
} from "../../setting/types/setting";

import { formatCurrency } from "../../../utils/formatCurrency";
import { formatDate } from "../../../utils/formatDate";

interface TripCardProps {
  trip: Trip;
  currency: Currency;
  dateFormat: DateFormat;
  onEdit: (trip: Trip) => void;
  onDelete: (trip: Trip) => void;
}

const statusColors: Record<
  Trip["status"],
  "success" | "info" | "warning"
> = {
  Upcoming: "info",
  Completed: "success",
  Planning: "warning",
};

function TripCard({
  trip,
  currency,
  dateFormat,
  onEdit,
  onDelete,
}: TripCardProps) {
  const navigate = useNavigate();

  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        border: 1,
        borderColor: "divider",
        borderRadius: 3,
        backgroundColor: "background.paper",
        transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 14px 32px rgba(41,45,40,0.09)",
          borderColor: "primary.light",
          "& .trip-card-image": {
            transform: "scale(1.06)",
          },
        },
      }}
    >
      {/* Image */}
      <Box
        sx={{
          position: "relative",
          height: 195,
          overflow: "hidden",
          backgroundColor: "action.hover",
        }}
      >
        <Box
          component="img"
          className="trip-card-image"
          src={trip.image}
          alt={trip.destination}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.65s cubic-bezier(0.2,0.7,0.3,1)",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.18), transparent 55%, rgba(0,0,0,0.12))",
            pointerEvents: "none",
          }}
        />

        <Chip
          label={trip.status}
          color={statusColors[trip.status]}
          size="small"
          sx={{
            position: "absolute",
            top: 14,
            left: 14,
            fontWeight: 700,
            backgroundColor: "background.paper",
            color: "text.primary",
            boxShadow: "0 3px 12px rgba(0,0,0,0.1)",
          }}
        />

        <Stack
          direction="row"
          sx={{
            position: "absolute",
            right: 12,
            bottom: 12,
            alignItems: "center",
            gap: 0.7,
            px: 1.3,
            py: 0.7,
            borderRadius: 2,
            color: "#fff",
            backgroundColor: "rgba(25,32,25,0.55)",
            backdropFilter: "blur(8px)",
          }}
        >
          <PeopleAltRoundedIcon sx={{ fontSize: 16 }} />
          <Typography variant="caption" sx={{ fontWeight: 600 }}>
            {trip.travelers} Travelers
          </Typography>
        </Stack>
      </Box>

      {/* Content */}
      <CardContent
        sx={{
          p: 2.5,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          "&:last-child": {
            pb: 2.5,
          },
        }}
      >
        <Stack spacing={2} sx={{ height: "100%" }}>
          {/* Destination */}
          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                mb: 0.6,
              }}
            >
              {trip.destination}
            </Typography>

            <Stack
              direction="row"
              sx={{ alignItems: "center", gap: 0.5 }}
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
                {trip.country}
              </Typography>
            </Stack>
          </Box>

          <Divider />

          {/* Dates */}
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              gap: 1,
            }}
          >
            <CalendarMonthRoundedIcon
              fontSize="small"
              sx={{ color: "primary.main" }}
            />

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {formatDate(trip.startDate, dateFormat)}
              {" – "}
              {formatDate(trip.endDate, dateFormat)}
            </Typography>
          </Stack>

          {/* Budget */}
          <Box
            sx={{
              mt: "auto",
              p: 2,
              borderRadius: 2.5,
              backgroundColor: "action.hover",
            }}
          >
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1,
                mb: 0.5,
              }}
            >
              <Stack
                direction="row"
                sx={{ alignItems: "center", gap: 0.7 }}
              >
                <AccountBalanceWalletRoundedIcon
                  sx={{
                    fontSize: 17,
                    color: "primary.main",
                  }}
                />

                <Typography
                  variant="caption"
                  color="text.secondary"
                >
                  Estimated Budget
                </Typography>
              </Stack>
            </Stack>

            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                overflowWrap: "anywhere",
              }}
            >
              {formatCurrency(trip.budget, currency)}
            </Typography>
          </Box>

          {/* Actions */}
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              gap: 1,
            }}
          >
            <Button
              fullWidth
              variant="contained"
              endIcon={<ArrowForwardRoundedIcon />}
              onClick={() =>
                navigate(`/destinations/${trip.destinationId}`)
              }
              className="interactive-button"
              sx={{
                flex: 1,
                py: 1.1,
                borderRadius: 2,
                fontWeight: 700,
              }}
            >
              View Details
            </Button>

            <IconButton
              aria-label="Edit trip"
              onClick={() => onEdit(trip)}
              sx={{
                border: 1,
                borderColor: "divider",
                borderRadius: 2,
                transition: "all 0.2s ease",
                "&:hover": {
                  color: "primary.main",
                  borderColor: "primary.main",
                  backgroundColor: "action.hover",
                },
              }}
            >
              <EditRoundedIcon fontSize="small" />
            </IconButton>

            <IconButton
              aria-label="Delete trip"
              onClick={() => onDelete(trip)}
              sx={{
                border: 1,
                borderColor: "divider",
                borderRadius: 2,
                color: "text.secondary",
                transition: "all 0.2s ease",
                "&:hover": {
                  color: "error.main",
                  borderColor: "error.light",
                  backgroundColor: "error.lighter",
                },
              }}
            >
              <DeleteOutlineRoundedIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default TripCard;
