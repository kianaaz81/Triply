import { Component } from "react";

import {
  Box,
  Button,
  Stack,
  Typography,
} from "@mui/material";

import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";

import type { ErrorInfo, ReactNode } from "react";

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Application Error:", error);
    console.error("Component Stack:", info.componentStack);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: 3,
            backgroundColor: "background.default",
          }}
        >
          <Stack
            spacing={2}
            sx={{
              maxWidth: 420,
              textAlign: "center",
            alignItems:"center"

            }}
          >
            <ErrorOutlineRoundedIcon
              sx={{
                fontSize: 64,
                color: "error.main",
              }}
            />

            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              Oops! Something went wrong.
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              An unexpected error occurred. Please reload the
              application and try again.
            </Typography>

            <Button
              variant="contained"
              startIcon={<RefreshRoundedIcon />}
              onClick={this.handleReload}
            >
              Reload Application
            </Button>
          </Stack>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default AppErrorBoundary;