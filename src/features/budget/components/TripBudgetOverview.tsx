
import {
  Box,
  Card,
  CardContent,
  Grid,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

import FlightTakeoffRoundedIcon from "@mui/icons-material/FlightTakeoffRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";

import type { BudgetExpense } from "../types/budget";
import type { Currency } from "../../setting/types/setting";
import type { Trip } from "../../trips/types/trip";

import { formatCurrency } from "../../../utils/formatCurrency";

interface TripBudgetOverviewProps {
  expenses: BudgetExpense[];
  trips: Trip[];
  currency: Currency;
}

function TripBudgetOverview({
  expenses,
  trips,
  currency,
}: TripBudgetOverviewProps) {
  if (trips.length === 0) {
    return (
      <Card
        elevation={0}
        sx={{
          p: 4,
          border: 1,
          borderColor: "divider",
          borderRadius: 3,
          textAlign: "center",
        }}
      >
        <Typography color="text.secondary">
          No trips available yet.
        </Typography>
      </Card>
    );
  }

  return (
    <Grid container spacing={2}>
      {trips.map((trip, index) => {
        const spent = expenses
          .filter((expense) => expense.tripId === trip.id)
          .reduce((sum, expense) => sum + expense.amount, 0);

        const percentage =
          trip.budget > 0
            ? (spent / trip.budget) * 100
            : spent > 0
              ? 100
              : 0;

        const progressValue = Math.min(percentage, 100);
        const isOverBudget = spent > trip.budget;
        const remaining = trip.budget - spent;

        return (
          <Grid
            key={trip.id}
            size={{ xs: 12, md: 6 }}
            className="stagger-item"
            sx={{ animationDelay: `${index * 0.07}s` }}
          >
            <Card
              className="interactive-card"
              elevation={0}
              sx={{
                height: "100%",
                border: 1,
                borderColor: "divider",
                borderRadius: 3.5,
                overflow: "hidden",
              }}
            >
              <CardContent sx={{ p: 2.5 }}>
                <Stack spacing={2.5}>
                  <Stack
                    direction="row"
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={1.5}
                      sx={{ alignItems: "center", minWidth: 0 }}
                    >
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: 2.5,
                          backgroundColor: "secondary.light",
                          color: "primary.dark",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <FlightTakeoffRoundedIcon />
                      </Box>

                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          variant="subtitle1"
                          sx={{ fontWeight: 800 }}
                          noWrap
                        >
                          {trip.destination}
                        </Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          noWrap
                        >
                          {trip.country}
                        </Typography>
                      </Box>
                    </Stack>

                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 800,
                        color: isOverBudget ? "error.main" : "primary.main",
                        flexShrink: 0,
                      }}
                    >
                      {Math.round(percentage)}%
                    </Typography>
                  </Stack>

                  <Box>
                    <Stack
                      direction="row"
                      sx={{
                        justifyContent: "space-between",
                        mb: 1,
                      }}
                    >
                      <Typography variant="body2" color="text.secondary">
                        Budget usage
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 700 }}
                      >
                        {formatCurrency(spent, currency)} /{" "}
                        {formatCurrency(trip.budget, currency)}
                      </Typography>
                    </Stack>

                    <LinearProgress
                      variant="determinate"
                      value={progressValue}
                      color={isOverBudget ? "error" : "primary"}
                      sx={{
                        height: 10,
                        borderRadius: 5,
                        backgroundColor: "action.hover",
                        "& .MuiLinearProgress-bar": {
                          borderRadius: 5,
                          transition: "transform 0.8s ease",
                        },
                      }}
                    />
                  </Box>

                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: 2.5,
                      backgroundColor: isOverBudget
                        ? "rgba(211, 47, 47, 0.07)"
                        : "rgba(113, 129, 107, 0.08)",
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ alignItems: "center" }}
                    >
                      {isOverBudget && (
                        <WarningAmberRoundedIcon
                          sx={{ color: "error.main", fontSize: 20 }}
                        />
                      )}

                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 700,
                          color: isOverBudget ? "error.main" : "primary.dark",
                        }}
                      >
                        {isOverBudget
                          ? `Over budget by ${formatCurrency(Math.abs(remaining), currency)}`
                          : `${formatCurrency(remaining, currency)} remaining`}
                      </Typography>
                    </Stack>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}

export default TripBudgetOverview;
