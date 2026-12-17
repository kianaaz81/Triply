
import {
  Box,
  Chip,
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import SortRoundedIcon from "@mui/icons-material/SortRounded";

import type { TripStatus } from "../types/trip";

export type TripSortOption =
  | "newest"
  | "oldest"
  | "budget-high"
  | "budget-low";

export type TripStatusFilter = TripStatus | "All";

interface TripsFiltersProps {
  search: string;
  status: TripStatusFilter;
  sortBy: TripSortOption;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: TripStatusFilter) => void;
  onSortChange: (value: TripSortOption) => void;
}

const statuses: TripStatusFilter[] = [
  "All",
  "Upcoming",
  "Planning",
  "Completed",
];

function TripsFilters({
  search,
  status,
  sortBy,
  onSearchChange,
  onStatusChange,
  onSortChange,
}: TripsFiltersProps) {
  return (
    <Box
      sx={{
        p: { xs: 2, sm: 2.5 },
        border: 1,
        borderColor: "divider",
        borderRadius: 3,
        backgroundColor: "background.paper",
      }}
    >
      <Stack spacing={2.5}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          sx={{
            alignItems: { xs: "stretch", sm: "center" },
            gap: 2,
          }}
        >
          <TextField
            fullWidth
            size="small"
            placeholder="Search trips or destinations..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            sx={{
              flex: 1,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "background.default",
              },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon color="action" />
                  </InputAdornment>
                ),
              },
            }}
          />

          <TextField
            select
            size="small"
            label="Sort by"
            value={sortBy}
            onChange={(event) =>
              onSortChange(event.target.value as TripSortOption)
            }
            sx={{
              minWidth: { xs: "100%", sm: 190 },
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "background.default",
              },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SortRoundedIcon color="action" />
                  </InputAdornment>
                ),
              },
            }}
          >
            <MenuItem value="newest">Latest trip first</MenuItem>
            <MenuItem value="oldest">Oldest trip first</MenuItem>
            <MenuItem value="budget-high">Highest budget</MenuItem>
            <MenuItem value="budget-low">Lowest budget</MenuItem>
          </TextField>
        </Stack>

        <Box>
          <Typography
            variant="body2"
            sx={{ fontWeight: 700, mb: 1.5 }}
          >
            Filter by status
          </Typography>

          <Stack
            direction="row"
            useFlexGap
            sx={{ gap: 1 , flexWrap:"wrap"}}
          >
            {statuses.map((item) => {
              const selected = status === item;

              return (
                <Chip
                  key={item}
                  clickable
                  label={item === "All" ? "All Trips" : item}
                  onClick={() => onStatusChange(item)}
                  color={selected ? "primary" : "default"}
                  variant={selected ? "filled" : "outlined"}
                  sx={{
                    px: 0.5,
                    borderRadius: 2,
                    fontWeight: selected ? 700 : 500,
                    borderColor: selected ? "primary.main" : "divider",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      borderColor: "primary.main",
                    },
                  }}
                />
              );
            })}
          </Stack>
        </Box>
      </Stack>
    </Box>
  );
}

export default TripsFilters;
