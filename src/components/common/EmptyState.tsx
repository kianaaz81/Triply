import {
  Box,
  Stack,
  Typography,
} from "@mui/material";

import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
}

function EmptyState({
  title,
  description,
  icon,
  action,
}: EmptyStateProps) {
  return (
    <Box
      sx={{
        width: "100%",
        py: 6,
        px: 3,
        border: 1,
        borderColor: "divider",
        borderRadius: 3,
        textAlign: "center",
      }}
    >
      <Stack
      sx={{alignItems:"center"}}
        spacing={2}
      >
        {icon && (
          <Box
            sx={{
              width: 64,
              height: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              backgroundColor: "action.hover",
              color: "text.secondary",
              "& > svg": {
                fontSize: 34,
              },
            }}
          >
            {icon}
          </Box>
        )}

        <Stack spacing={0.5}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            {description}
          </Typography>
        </Stack>

        {action}
      </Stack>
    </Box>
  );
}

export default EmptyState;