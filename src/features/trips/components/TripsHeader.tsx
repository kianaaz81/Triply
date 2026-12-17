
import {
  Box,
  Button,
  Stack,
  Typography,
} from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import FlightTakeoffRoundedIcon from "@mui/icons-material/FlightTakeoffRounded";

interface TripsHeaderProps {
  onCreateClick: () => void;
}

function TripsHeader({ onCreateClick }: TripsHeaderProps) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      sx={{
        alignItems: { xs: "flex-start", sm: "center" },
        justifyContent: "space-between",
        gap: 2,
      }}
    >
      <Box>
        <Stack
          direction="row"
          sx={{ alignItems: "center", gap: 1, mb: 1 }}
        >
          <FlightTakeoffRoundedIcon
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
            YOUR TRAVEL SPACE
          </Typography>
        </Stack>

        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            mb: 0.8,
            fontSize: { xs: "1.8rem", sm: "2.1rem" },
          }}
        >
          My Trips
        </Typography>

        <Typography color="text.secondary">
          Keep track of your adventures and upcoming journeys.
        </Typography>
      </Box>

      <Button
        variant="contained"
        startIcon={<AddRoundedIcon />}
        onClick={onCreateClick}
        className="interactive-button"
        sx={{
          borderRadius: 2.5,
          px: 2.5,
          py: 1.3,
          fontWeight: 700,
          boxShadow: "none",
          whiteSpace: "nowrap",
        }}
      >
        Create New Trip
      </Button>
    </Stack>
  );
}

export default TripsHeader;
