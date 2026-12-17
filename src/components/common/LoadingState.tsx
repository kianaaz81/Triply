import {
  Box,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";

interface LoadingStateProps {
  message?: string;
  minHeight?: number | string;
}

function LoadingState({
  message = "Loading...",
  minHeight = 240,
}: LoadingStateProps) {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Stack sx={{alignItems:"center"}} spacing={2}>
        <CircularProgress size={32} />

        <Typography
          variant="body2"
          color="text.secondary"
        >
          {message}
        </Typography>
      </Stack>
    </Box>
  );
}

export default LoadingState;