import {
  Box,
  Button,
  Stack,
  Typography,
} from "@mui/material";

import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

function ErrorState({
  title = "Something went wrong",
  message = "We couldn't load the information. Please try again.",
  onRetry,
}: ErrorStateProps) {
  return (
    <Box
      sx={{
        width: "100%",
        py: 5,
        px: 3,
        border: 1,
        borderColor: "divider",
        borderRadius: 3,
      }}
    >
      <Stack sx={{alignItems:"center"}} spacing={2}>
        <ErrorOutlineRoundedIcon
          sx={{
            fontSize: 44,
            color: "error.main",
          }}
        />

        <Stack spacing={0.5} sx={{alignItems:"center"}}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{textAlign:"center"}}
          >
            {message}
          </Typography>
        </Stack>

        {onRetry && (
          <Button
            variant="outlined"
            startIcon={<RefreshRoundedIcon />}
            onClick={onRetry}
          >
            Try Again
          </Button>
        )}
      </Stack>
    </Box>
  );
}

export default ErrorState;