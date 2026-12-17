
import { useEffect, useState } from "react";

import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";

import type { Trip } from "../types/trip";
import { destinations } from "../../discover/data/destinatinData";
import { DateRangePicker } from "../../../components/common/date-rang-picker";


interface CreateTripDialogProps {
  open: boolean;
  tripToEdit: Trip | null;
  onClose: () => void;
  onCreate: (trip: Trip) => void;
  onUpdate: (trip: Trip) => void;
}

interface TripFormData {
  destinationId: string;
  startDate: string;
  endDate: string;
  travelers: string;
  budget: string;
}

const initialFormData: TripFormData = {
  destinationId: "",
  startDate: "",
  endDate: "",
  travelers: "1",
  budget: "",
};

function CreateTripDialog({
  open,
  tripToEdit,
  onClose,
  onCreate,
  onUpdate,
}: CreateTripDialogProps) {
  const [formData, setFormData] =
    useState<TripFormData>(initialFormData);

  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;

    if (tripToEdit) {
      setFormData({
        destinationId: String(tripToEdit.destinationId),
        startDate: tripToEdit.startDate,
        endDate: tripToEdit.endDate,
        travelers: String(tripToEdit.travelers),
        budget: String(tripToEdit.budget),
      });
    } else {
      setFormData(initialFormData);
    }

    setError("");
  }, [open, tripToEdit]);

  const selectedDestination = destinations.find(
    (destination) =>
      destination.id === Number(formData.destinationId)
  );

  const handleChange = (
    field: keyof TripFormData,
    value: string
  ) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));

    setError("");
  };

  const handleDateRangeChange = (range: {
    start: string;
    end: string;
  }) => {
    setFormData((current) => ({
      ...current,
      startDate: range.start,
      endDate: range.end,
    }));

    setError("");
  };

  const handleSubmit = () => {
    if (
      !formData.destinationId ||
      !formData.startDate ||
      !formData.endDate ||
      !formData.budget
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (formData.endDate <= formData.startDate) {
      setError("End date must be after start date.");
      return;
    }

    const travelers = Number(formData.travelers);
    const budget = Number(formData.budget);

    if (
      !Number.isInteger(travelers) ||
      travelers < 1 ||
      !Number.isFinite(budget) ||
      budget <= 0
    ) {
      setError("Please enter valid travelers and budget values.");
      return;
    }

    if (!selectedDestination) {
      setError("Please select a valid destination.");
      return;
    }

    const newTrip: Trip = {
      id: tripToEdit?.id ?? Date.now(),
      destinationId: selectedDestination.id,
      destination: selectedDestination.name,
      country: selectedDestination.country,
      image: selectedDestination.image,
      startDate: formData.startDate,
      endDate: formData.endDate,
      status: tripToEdit?.status ?? "Planning",
      travelers,
      budget,
    };

    if (tripToEdit) {
      onUpdate(newTrip);
    } else {
      onCreate(newTrip);
    }

    setFormData(initialFormData);
    setError("");
    onClose();
  };

  const handleClose = () => {
    setFormData(initialFormData);
    setError("");
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: 4,
          backgroundImage: "none",
        },
      }}
    >
      <DialogTitle
        sx={{
          fontWeight: 700,
          fontSize: 23,
          pb: 1,
        }}
      >
        {tripToEdit ? "Edit Trip" : "Plan a New Trip"}
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2.5} sx={{ pt: 2 }}>
          <TextField
            select
            label="Destination"
            fullWidth
            value={formData.destinationId}
            onChange={(event) =>
              handleChange("destinationId", event.target.value)
            }
          >
            {destinations.map((destination) => (
              <MenuItem
                key={destination.id}
                value={destination.id}
              >
                {destination.name}, {destination.country}
              </MenuItem>
            ))}
          </TextField>

          <DateRangePicker
            value={{
              start: formData.startDate,
              end: formData.endDate,
            }}
            onChange={handleDateRangeChange}
            calendarType="gregorian"
            disablePast={!tripToEdit}
          />

          <TextField
            label="Number of Travelers"
            type="number"
            fullWidth
            value={formData.travelers}
            onChange={(event) =>
              handleChange("travelers", event.target.value)
            }
            slotProps={{
              htmlInput: {
                min: 1,
                step: 1,
              },
            }}
          />

          <TextField
            label="Estimated Budget ($)"
            type="number"
            fullWidth
            value={formData.budget}
            onChange={(event) =>
              handleChange("budget", event.target.value)
            }
            slotProps={{
              htmlInput: {
                min: 1,
              },
            }}
          />

          {error && (
            <Alert severity="error" sx={{ borderRadius: 2 }}>
              {error}
            </Alert>
          )}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button onClick={handleClose} color="inherit">
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={{
            px: 3,
            borderRadius: 2,
            bgcolor: "primary.main",
            "&:hover": {
              bgcolor: "primary.dark",
            },
          }}
        >
          {tripToEdit ? "Save Changes" : "Create Trip"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default CreateTripDialog;
