
import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";

import type {
  BudgetExpense,
  ExpenseCategory,
} from "../types/budget";

import type { Trip } from "../../trips/types/trip";
import type { Currency } from "../../setting/types/setting";

interface ExpenseDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (expense: Omit<BudgetExpense, "id">) => void;
  expense?: BudgetExpense | null;
  trips: Trip[];
  currency: Currency;
}

interface ExpenseFormData {
  tripId: number;
  title: string;
  amount: string;
  category: ExpenseCategory;
  date: string;
  note: string;
}

const categories: ExpenseCategory[] = [
  "Accommodation",
  "Food",
  "Transport",
  "Activities",
  "Shopping",
  "Other",
];

const getTodayDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const emptyForm: ExpenseFormData = {
  tripId: 0,
  title: "",
  amount: "",
  category: "Other",
  date: getTodayDate(),
  note: "",
};

function ExpenseDialog({
  open,
  onClose,
  onSubmit,
  expense,
  trips,
  currency,
}: ExpenseDialogProps) {
  const [form, setForm] = useState<ExpenseFormData>(emptyForm);

  useEffect(() => {
    if (expense) {
      setForm({
        tripId: expense.tripId,
        title: expense.title,
        amount: String(expense.amount),
        category: expense.category,
        date: expense.date,
        note: expense.note ?? "",
      });
    } else {
      setForm({
        ...emptyForm,
        tripId: trips[0]?.id ?? 0,
        date: getTodayDate(),
      });
    }
  }, [expense, open, trips]);

  const handleChange = (
    field: keyof ExpenseFormData,
    value: string | number
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    const amount = Number(form.amount);

    if (
      !form.title.trim() ||
      !form.tripId ||
      !form.date ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      return;
    }

    onSubmit({
      tripId: form.tripId,
      title: form.title.trim(),
      amount,
      category: form.category,
      date: form.date,
      note: form.note.trim() || undefined,
    });

    onClose();
  };

  const isFormInvalid =
    !form.title.trim() ||
    !form.tripId ||
    !form.date ||
    !form.amount ||
    !Number.isFinite(Number(form.amount)) ||
    Number(form.amount) <= 0;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      sx={{
    "& .MuiDialog-paper": {
      borderRadius: 3.5,
      backgroundImage: "none",
    },
  }}
    >
      <DialogTitle sx={{ px: 3, pt: 3, pb: 2 }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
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
            }}
          >
            <ReceiptLongRoundedIcon />
          </Box>

          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              {expense ? "Edit Expense" : "Add New Expense"}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {expense
                ? "Update your transaction details."
                : "Add a new transaction to your travel budget."}
            </Typography>
          </Box>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ px: 3, pt: "12px !important" }}>
        <Stack spacing={2.5}>
          <TextField
            select
            fullWidth
            label="Trip"
            value={form.tripId}
            onChange={(event) =>
              handleChange("tripId", Number(event.target.value))
            }
            disabled={trips.length === 0}
          >
            {trips.map((trip) => (
              <MenuItem key={trip.id} value={trip.id}>
                {trip.destination}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            label="Expense title"
            placeholder="e.g. Hotel reservation"
            value={form.title}
            onChange={(event) =>
              handleChange("title", event.target.value)
            }
          />

          <TextField
            fullWidth
            type="number"
            label={`Amount (${currency})`}
            placeholder="Enter amount"
            value={form.amount}
            onChange={(event) =>
              handleChange("amount", event.target.value)
            }
            slotProps={{
              htmlInput: {
                min: 0,
                step: "any",
              },
            }}
          />

          <TextField
            select
            fullWidth
            label="Category"
            value={form.category}
            onChange={(event) =>
              handleChange(
                "category",
                event.target.value as ExpenseCategory
              )
            }
          >
            {categories.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            type="date"
            label="Date"
            value={form.date}
            onChange={(event) =>
              handleChange("date", event.target.value)
            }
            slotProps={{
              inputLabel: { shrink: true },
            }}
          />

          <TextField
            fullWidth
            multiline
            minRows={3}
            label="Note (optional)"
            placeholder="Add some details about this expense..."
            value={form.note}
            onChange={(event) =>
              handleChange("note", event.target.value)
            }
          />
        </Stack>
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          pb: 3,
          pt: 2,
          gap: 1,
        }}
      >
        <Button
          onClick={onClose}
          color="inherit"
          sx={{
            borderRadius: 2,
            px: 2.5,
            textTransform: "none",
          }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={isFormInvalid}
          className="interactive-button"
          sx={{
            borderRadius: 2,
            px: 2.5,
            textTransform: "none",
            fontWeight: 700,
          }}
        >
          {expense ? "Save Changes" : "Add Expense"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ExpenseDialog;
