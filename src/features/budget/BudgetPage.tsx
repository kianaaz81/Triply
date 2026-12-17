
import { useMemo, useState } from "react";

import {
  Box,
  Button,
  Stack,
  Typography,
} from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";

import type { BudgetExpense } from "./types/budget";
import { trips } from "../trips/data/tripData";
import { useBudget } from "./hooks/useBudget";
import { useSettings } from "../setting/context/SettingsContext";

import BudgetSummary from "./components/BudgetSummary";
import TripBudgetOverview from "./components/TripBudgetOverview";
import ExpenseFilters from "./components/ExpenseFilters";
import ExpenseList from "./components/ExpenseList";
import ExpenseDialog from "./components/ExpenseDialog";

function BudgetPage() {
  const {
    expenses,
    addExpense,
    updateExpense,
    deleteExpense,
  } = useBudget();

  const { settings } = useSettings();
  const { currency, dateFormat } = settings.preferences;

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedExpense, setSelectedExpense] =
    useState<BudgetExpense | null>(null);

  const [selectedTrip, setSelectedTrip] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredExpenses = useMemo(() => {
    return expenses
      .filter((expense) => {
        const matchesTrip =
          selectedTrip === "all" ||
          expense.tripId === Number(selectedTrip);

        const matchesCategory =
          selectedCategory === "all" ||
          expense.category === selectedCategory;

        return matchesTrip && matchesCategory;
      })
      .sort(
        (a, b) =>
          new Date(b.date).getTime() - new Date(a.date).getTime()
      );
  }, [expenses, selectedTrip, selectedCategory]);

  const getTripName = (tripId: number) => {
    return (
      trips.find((trip) => trip.id === tripId)?.destination ??
      "Unknown Trip"
    );
  };

  const handleOpenCreateDialog = () => {
    setSelectedExpense(null);
    setDialogOpen(true);
  };

  const handleEditExpense = (expense: BudgetExpense) => {
    setSelectedExpense(expense);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedExpense(null);
  };

  const handleSubmitExpense = (
    expenseData: Omit<BudgetExpense, "id">
  ) => {
    if (selectedExpense) {
      updateExpense({
        ...expenseData,
        id: selectedExpense.id,
      });
    } else {
      addExpense(expenseData);
    }

    setSelectedExpense(null);
  };

  return (
    <Stack spacing={4} className="page-transition">
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 2,
        }}
      >
        <Box>
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center", mb: 1 }}
          >
            <AccountBalanceWalletRoundedIcon
              sx={{ color: "primary.main", fontSize: 20 }}
            />

            <Typography
              variant="overline"
              sx={{
                color: "primary.main",
                fontWeight: 700,
                letterSpacing: 1.5,
              }}
            >
              TRAVEL FINANCES
            </Typography>
          </Stack>

          <Typography
            variant="h4"
            sx={{ fontWeight: 800, letterSpacing: -1, mb: 1 }}
          >
            Budget & Expenses
          </Typography>

          <Typography color="text.secondary">
            Keep track of your spending and stay on top of every trip.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={handleOpenCreateDialog}
          className="interactive-button"
          sx={{
            borderRadius: 2.5,
            px: 2.5,
            py: 1.3,
            fontWeight: 700,
            textTransform: "none",
          }}
        >
          Add Expense
        </Button>
      </Stack>

      {/* Summary */}
      <BudgetSummary
        expenses={filteredExpenses}
        currency={currency}
      />

      {/* Trip Budget */}
      <Box>
        <Box sx={{ mb: 2.5 }}>
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>
            Trip Budget Overview
          </Typography>

          <Typography variant="body2" color="text.secondary">
            See how much you've spent on each adventure.
          </Typography>
        </Box>

        <TripBudgetOverview
          expenses={expenses}
          trips={trips}
          currency={currency}
        />
      </Box>

      {/* Expenses */}
      <Stack spacing={2}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 1,
          }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>
              Recent Expenses
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Review and manage your travel transactions.
            </Typography>
          </Box>

          <Typography
            variant="body2"
            sx={{
              color: "primary.main",
              fontWeight: 700,
            }}
          >
            {filteredExpenses.length} transactions
          </Typography>
        </Stack>

        <ExpenseFilters
          trips={trips}
          selectedTrip={selectedTrip}
          selectedCategory={selectedCategory}
          onTripChange={setSelectedTrip}
          onCategoryChange={setSelectedCategory}
        />

        <ExpenseList
          expenses={filteredExpenses}
          currency={currency}
          dateFormat={dateFormat}
          getTripName={getTripName}
          onEdit={handleEditExpense}
          onDelete={deleteExpense}
        />
      </Stack>

      {/* Dialog */}
      <ExpenseDialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        onSubmit={handleSubmitExpense}
        expense={selectedExpense}
        trips={trips}
        currency={currency}
      />
    </Stack>
  );
}

export default BudgetPage;
