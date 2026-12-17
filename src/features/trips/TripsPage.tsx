
import { useMemo, useState } from "react";

import {
  Box,
  Button,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import LuggageRoundedIcon from "@mui/icons-material/LuggageRounded";
import FlightTakeoffRoundedIcon from "@mui/icons-material/FlightTakeoffRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

import type { Trip } from "./types/trip";
import { useTrips } from "./hooks/useTrip";
import { useSettings } from "../setting/context/SettingsContext";

import type {
  TripSortOption,
  TripStatusFilter,
} from "./components/TripsFilters";

import { useFilteredTrips } from "./hooks/useFilteredTrips";

import TripsHeader from "./components/TripsHeader";
import TripsStats from "./components/TripsStats";
import TripsFilters from "./components/TripsFilters";
import EmptyState from "../../components/common/EmptyState";
import TripCard from "./components/TripCard";
import CreateTripDialog from "./components/CreateTrip";
import DeleteTripDialog from "./components/DeleteTrip";

import { formatDate } from "../../utils/formatDate";

function TripsPage() {
  const {
    trips,
    addTrip,
    updateTrip,
    deleteTrip,
  } = useTrips();

  const { settings } = useSettings();
  const { currency, dateFormat } = settings.preferences;

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [tripToEdit, setTripToEdit] = useState<Trip | null>(null);
  const [tripToDelete, setTripToDelete] = useState<Trip | null>(null);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<TripStatusFilter>("All");
  const [sortBy, setSortBy] = useState<TripSortOption>("newest");

  const filteredTrips = useFilteredTrips({
    trips,
    search,
    status,
    sortBy,
  });

  const featuredTrip = useMemo(() => {
    return trips
      .filter(
        (trip) =>
          trip.status === "Upcoming" || trip.status === "Planning",
      )
      .sort(
        (a, b) =>
          new Date(a.startDate).getTime() -
          new Date(b.startDate).getTime(),
      )[0];
  }, [trips]);

  const handleCreate = (newTrip: Trip) => {
    addTrip(newTrip);
    setIsDialogOpen(false);
  };

  const handleEdit = (trip: Trip) => {
    setTripToEdit(trip);
    setIsDialogOpen(true);
  };

  const handleUpdate = (updatedTrip: Trip) => {
    updateTrip(updatedTrip);
    setIsDialogOpen(false);
    setTripToEdit(null);
  };

  const handleCloseForm = () => {
    setIsDialogOpen(false);
    setTripToEdit(null);
  };

  const handleDelete = () => {
    if (!tripToDelete) return;

    deleteTrip(tripToDelete.id);
    setTripToDelete(null);
  };

  return (
    <Stack spacing={4} className="page-transition">
      <TripsHeader
        onCreateClick={() => setIsDialogOpen(true)}
      />

      <TripsStats
        trips={trips}
        currency={currency}
      />

      {/* Featured Trip */}
      {featuredTrip && (
        <Paper
          elevation={0}
          sx={{
            position: "relative",
            minHeight: { xs: 260, md: 300 },
            overflow: "hidden",
            borderRadius: 4,
            color: "#fff",
            isolation: "isolate",
            display: "flex",
            alignItems: "flex-end",
            "&::before": {
              content: '""',
              position: "absolute",
              inset: 0,
              zIndex: -1,
              backgroundImage: `url(${featuredTrip.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              transition: "transform 0.7s ease",
            },
            "&::after": {
              content: '""',
              position: "absolute",
              inset: 0,
              zIndex: -1,
              background:
                "linear-gradient(90deg, rgba(24,34,25,0.88) 0%, rgba(24,34,25,0.58) 55%, rgba(24,34,25,0.12) 100%)",
            },
            "&:hover::before": {
              transform: "scale(1.035)",
            },
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: 650,
              p: { xs: 3, sm: 4, md: 5 },
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: "#D8BFA3",
                fontWeight: 700,
                letterSpacing: 1.5,
              }}
            >
              YOUR NEXT ADVENTURE
            </Typography>

            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                mt: 1,
                mb: 1,
                fontSize: { xs: "1.8rem", sm: "2.3rem" },
              }}
            >
              {featuredTrip.destination}
            </Typography>

            <Typography
              sx={{
                color: "rgba(255,255,255,0.82)",
                mb: 2.5,
              }}
            >
              {featuredTrip.country}
            </Typography>

            <Stack
              direction="row"
              useFlexGap
              sx={{ gap: 2, mb: 3 , flexWrap:"wrap"}}
            >
              <Stack
                direction="row"
                sx={{ alignItems: "center", gap: 0.8 }}
              >
                <CalendarMonthRoundedIcon fontSize="small" />
                <Typography variant="body2">
                  {formatDate(featuredTrip.startDate, dateFormat)}
                </Typography>
              </Stack>

              <Stack
                direction="row"
                sx={{ alignItems: "center", gap: 0.8 }}
              >
                <FlightTakeoffRoundedIcon fontSize="small" />
                <Typography variant="body2">
                  {featuredTrip.travelers} Travelers
                </Typography>
              </Stack>
            </Stack>

            <Button
              variant="contained"
              endIcon={<ArrowForwardRoundedIcon />}
              onClick={() =>
                handleEdit(featuredTrip)
              }
              className="interactive-button"
              sx={{
                color: "primary.dark",
                backgroundColor: "#fff",
                px: 2.5,
                py: 1.1,
                "&:hover": {
                  backgroundColor: "#F5F2EA",
                },
              }}
            >
              Manage Trip
            </Button>
          </Box>
        </Paper>
      )}

      {/* Trips List */}
      <Stack spacing={2.5}>
        <Box>
          <Typography
            variant="h5"
            sx={{ fontWeight: 800, mb: 0.7 }}
          >
            All Your Trips
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Your travel plans, all in one place.
          </Typography>
        </Box>

        <TripsFilters
          search={search}
          status={status}
          sortBy={sortBy}
          onSearchChange={setSearch}
          onStatusChange={setStatus}
          onSortChange={setSortBy}
        />

        <Box>
          {filteredTrips.length === 0 ? (
            <EmptyState
              title={
                trips.length === 0
                  ? "No trips yet"
                  : "No trips found"
              }
              description={
                trips.length === 0
                  ? "Start planning your next adventure!"
                  : "Try changing your search or filters."
              }
              icon={<LuggageRoundedIcon />}
              action={
                trips.length === 0 ? (
                  <Button
                    variant="contained"
                    onClick={() => setIsDialogOpen(true)}
                    startIcon={<FlightTakeoffRoundedIcon />}
                  >
                    Create your first trip
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2 }}
              >
                Showing {filteredTrips.length}{" "}
                {filteredTrips.length === 1 ? "trip" : "trips"}
              </Typography>

              <Grid container spacing={3}>
                {filteredTrips.map((trip) => (
                  <Grid
                    key={trip.id}
                    size={{ xs: 12, sm: 6, lg: 4 }}
                  >
                    <TripCard
                      trip={trip}
                      currency={currency}
                      dateFormat={dateFormat}
                      onEdit={handleEdit}
                      onDelete={setTripToDelete}
                    />
                  </Grid>
                ))}
              </Grid>
            </>
          )}
        </Box>
      </Stack>

      <CreateTripDialog
        open={isDialogOpen}
        tripToEdit={tripToEdit}
        onClose={handleCloseForm}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
      />

      <DeleteTripDialog
        open={Boolean(tripToDelete)}
        tripName={tripToDelete?.destination ?? ""}
        onClose={() => setTripToDelete(null)}
        onConfirm={handleDelete}
      />
    </Stack>
  );
}

export default TripsPage;
