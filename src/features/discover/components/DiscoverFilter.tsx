
import {
  Box,
  Chip,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";

import type { Continent } from "../types/destination";

interface DiscoverFiltersProps {
  search: string;
  continent: Continent | "All";
  onSearchChange: (value: string) => void;
  onContinentChange: (value: Continent | "All") => void;
}

const continents: (Continent | "All")[] = [
  "All",
  "Europe",
  "Asia",
  "Africa",
  "North America",
];

function DiscoverFilters({
  search,
  continent,
  onSearchChange,
  onContinentChange,
}: DiscoverFiltersProps) {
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
        <TextField
          fullWidth
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by destination or country..."
          size="small"
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              backgroundColor: "background.default",
              transition: "box-shadow 0.2s ease",
              "&.Mui-focused": {
                boxShadow: "0 0 0 3px rgba(113,129,107,0.12)",
              },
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

        <Box>
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              gap: 1,
              mb: 1.5,
            }}
          >
            <TuneRoundedIcon
              sx={{ fontSize: 18, color: "text.secondary" }}
            />
            <Typography
              variant="body2"
              sx={{ fontWeight: 700 }}
            >
              Explore by continent
            </Typography>
          </Stack>

          <Stack
          sx={{flexWrap:"wrap"}}
            direction="row"
            useFlexGap
            spacing={1}
          >
            {continents.map((item) => {
              const selected = continent === item;

              return (
                <Chip
                  key={item}
                  clickable
                  label={item === "All" ? "All places" : item}
                  onClick={() => onContinentChange(item)}
                  color={selected ? "primary" : "default"}
                  variant={selected ? "filled" : "outlined"}
                  sx={{
                    px: 0.5,
                    borderRadius: 2,
                    fontWeight: selected ? 700 : 500,
                    borderColor: selected ? "primary.main" : "divider",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      borderColor: "primary.main",
                      backgroundColor: selected
                        ? "primary.dark"
                        : "action.hover",
                      transform: "translateY(-2px)",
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

export default DiscoverFilters;
