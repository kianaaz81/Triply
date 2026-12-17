
import {
  Box,
  Card,
  CardContent,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";

import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import HotelRoundedIcon from "@mui/icons-material/HotelRounded";
import RestaurantRoundedIcon from "@mui/icons-material/RestaurantRounded";
import DirectionsBusRoundedIcon from "@mui/icons-material/DirectionsBusRounded";
import LocalActivityRoundedIcon from "@mui/icons-material/LocalActivityRounded";
import ShoppingBagRoundedIcon from "@mui/icons-material/ShoppingBagRounded";
import MoreHorizRoundedIcon from "@mui/icons-material/MoreHorizRounded";

import type { BudgetExpense } from "../types/budget";
import type {
  Currency,
  DateFormat,
} from "../../setting/types/setting";

import { formatCurrency } from "../../../utils/formatCurrency";
import { formatDate } from "../../../utils/formatDate";
import EmptyState from "../../../components/common/EmptyState";

interface ExpenseListProps {
  expenses: BudgetExpense[];
  currency: Currency;
  dateFormat: DateFormat;
  getTripName: (tripId: number) => string;
  onEdit: (expense: BudgetExpense) => void;
  onDelete: (expenseId: number) => void;
}

const categoryStyles = {
  Accommodation: {
    icon: <HotelRoundedIcon />,
    color: "#71816B",
    background: "rgba(113, 129, 107, 0.12)",
  },
  Food: {
    icon: <RestaurantRoundedIcon />,
    color: "#B58B61",
    background: "rgba(216, 191, 163, 0.25)",
  },
  Transport: {
    icon: <DirectionsBusRoundedIcon />,
    color: "#6C8C9B",
    background: "rgba(108, 140, 155, 0.13)",
  },
  Activities: {
    icon: <LocalActivityRoundedIcon />,
    color: "#947FA8",
    background: "rgba(148, 127, 168, 0.13)",
  },
  Shopping: {
    icon: <ShoppingBagRoundedIcon />,
    color: "#B77D7D",
    background: "rgba(183, 125, 125, 0.13)",
  },
  Other: {
    icon: <MoreHorizRoundedIcon />,
    color: "#777D73",
    background: "rgba(119, 125, 115, 0.12)",
  },
};

function ExpenseList({
  expenses,
  currency,
  dateFormat,
  getTripName,
  onEdit,
  onDelete,
}: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <EmptyState
        icon={<ReceiptLongRoundedIcon />}
        title="No expenses found"
        description="Try changing your filters or add a new expense."
      />
    );
  }

  return (
    <Stack spacing={1.5}>
      {expenses.map((expense, index) => {
        const categoryStyle = categoryStyles[expense.category];

        return (
          <Card
            key={expense.id}
            className="interactive-card"
            elevation={0}
            sx={{
              border: 1,
              borderColor: "divider",
              borderRadius: 3,
              animationDelay: `${index * 0.04}s`,
            }}
          >
            <CardContent sx={{ p: 2 }}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                sx={{
                  justifyContent: "space-between",
                  alignItems: { xs: "stretch", sm: "center" },
                  gap: 2,
                }}
              >
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ minWidth: 0, alignItems: "center" }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 2.5,
                      backgroundColor: categoryStyle.background,
                      color: categoryStyle.color,
                      "& svg": { fontSize: 23 },
                    }}
                  >
                    {categoryStyle.icon}
                  </Box>

                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 700,
                        overflowWrap: "anywhere",
                      }}
                    >
                      {expense.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 0.3 }}
                    >
                      {getTripName(expense.tripId)} ·{" "}
                      {formatDate(expense.date, dateFormat)}
                    </Typography>

                    <Chip
                      label={expense.category}
                      size="small"
                      sx={{
                        mt: 1,
                        borderRadius: 1.5,
                        backgroundColor: categoryStyle.background,
                        color: categoryStyle.color,
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                </Stack>

                <Stack
                  direction="row"
                  sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                    pl: { xs: 7.5, sm: 0 },
                    gap: 1,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 800,
                      overflowWrap: "anywhere",
                    }}
                  >
                    {formatCurrency(expense.amount, currency)}
                  </Typography>

                  <Stack direction="row" spacing={0.5}>
                    <Tooltip title="Edit expense">
                      <IconButton
                        size="small"
                        aria-label="Edit expense"
                        onClick={() => onEdit(expense)}
                        sx={{
                          color: "text.secondary",
                          "&:hover": {
                            color: "primary.main",
                            backgroundColor: "action.hover",
                          },
                        }}
                      >
                        <EditRoundedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Delete expense">
                      <IconButton
                        size="small"
                        aria-label="Delete expense"
                        onClick={() => onDelete(expense.id)}
                        sx={{
                          color: "text.secondary",
                          "&:hover": {
                            color: "error.main",
                            backgroundColor: "rgba(211, 47, 47, 0.07)",
                          },
                        }}
                      >
                        <DeleteOutlineRoundedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        );
      })}
    </Stack>
  );
}

export default ExpenseList;
