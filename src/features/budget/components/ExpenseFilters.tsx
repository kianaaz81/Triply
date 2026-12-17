
import {
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import FilterListRoundedIcon from "@mui/icons-material/FilterListRounded";

import type { ExpenseCategory } from "../types/budget";
import type { Trip } from "../../trips/types/trip";

interface ExpenseFiltersProps {
  trips: Trip[];
  selectedTrip: string;
  selectedCategory: string;
  onTripChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
}

const categories: ExpenseCategory[] = [
  "Accommodation",
  "Food",
  "Transport",
  "Activities",
  "Shopping",
  "Other",
];

function ExpenseFilters({
  trips,
  selectedTrip,
  selectedCategory,
  onTripChange,
  onCategoryChange,
}: ExpenseFiltersProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        border: 1,
        borderColor: "divider",
        borderRadius: 3,
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ alignItems: { xs: "stretch", sm: "center" } }}
      >
        <Stack
          direction="row"
          spacing={1}
          sx={{
            alignItems: "center",
            minWidth: { sm: 110 },
          }}
        >
          <FilterListRoundedIcon sx={{ color: "primary.main" }} />

          <Typography sx={{ fontWeight: 700 }}>
            Filters
          </Typography>
        </Stack>

        <TextField
          select
          fullWidth
          size="small"
          label="Filter by trip"
          value={selectedTrip}
          onChange={(event) => onTripChange(event.target.value)}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
            },
          }}
        >
          <MenuItem value="all">All Trips</MenuItem>

          {trips.map((trip) => (
            <MenuItem key={trip.id} value={String(trip.id)}>
              {trip.destination}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          fullWidth
          size="small"
          label="Filter by category"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
            },
          }}
        >
          <MenuItem value="all">All Categories</MenuItem>

          {categories.map((category) => (
            <MenuItem key={category} value={category}>
              {category}
            </MenuItem>
          ))}
        </TextField>
      </Stack>
    </Paper>
  );
}

export default ExpenseFilters;
