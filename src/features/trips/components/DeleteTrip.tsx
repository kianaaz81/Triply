import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";

interface DeleteTripDialogProps {
  open: boolean;
  tripName: string;
  onClose: () => void;
  onConfirm: () => void;
}

function DeleteTripDialog({
  open,
  tripName,
  onClose,
  onConfirm,
}: DeleteTripDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
    >
      <DialogTitle sx={{ fontWeight: 700 }}>
        Delete Trip?
      </DialogTitle>

      <DialogContent>
        <Typography color="text.secondary">
          Are you sure you want to delete your trip to{" "}
          <strong>{tripName}</strong>?
          This action cannot be undone.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button
          color="inherit"
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          color="error"
          onClick={onConfirm}
        >
          Delete Trip
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default DeleteTripDialog;