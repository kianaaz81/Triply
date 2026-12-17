
import {
  Grid,
  Card,
  CardContent,
  Stack,
  Typography,
  Box,
} from "@mui/material";

import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";

import type { BudgetExpense } from "../types/budget";
import type { Currency } from "../../setting/types/setting";

import { formatCurrency } from "../../../utils/formatCurrency";

interface BudgetSummaryProps {
  expenses: BudgetExpense[];
  currency: Currency;
}

function BudgetSummary({ expenses, currency }: BudgetSummaryProps) {
  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const average = expenses.length > 0 ? total / expenses.length : 0;

  const highestExpense =
    expenses.length > 0
      ? Math.max(...expenses.map((expense) => expense.amount))
      : 0;

  const stats = [
    {
      title: "Total Expenses",
      value: formatCurrency(total, currency),
      subtitle: "Total amount spent",
      icon: <AccountBalanceWalletRoundedIcon />,
      color: "#71816B",
      background: "rgba(113, 129, 107, 0.13)",
    },
    {
      title: "Transactions",
      value: expenses.length.toString(),
      subtitle: "Recorded expenses",
      icon: <ReceiptLongRoundedIcon />,
      color: "#B58B61",
      background: "rgba(216, 191, 163, 0.3)",
    },
    {
      title: "Average Expense",
      value: formatCurrency(average, currency),
      subtitle: "Per transaction",
      icon: <TrendingUpRoundedIcon />,
      color: "#6C8C9B",
      background: "rgba(108, 140, 155, 0.13)",
    },
    {
      title: "Highest Expense",
      value: formatCurrency(highestExpense, currency),
      subtitle: "Largest transaction",
      icon: <PaymentsRoundedIcon />,
      color: "#B77D7D",
      background: "rgba(183, 125, 125, 0.13)",
    },
  ];

  return (
    <Grid container spacing={2}>
      {stats.map((stat, index) => (
        <Grid
          key={stat.title}
          size={{ xs: 12, sm: 6, lg: 3 }}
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
              backgroundColor: "background.paper",
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Stack
                direction="row"
                sx={{
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 1,
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1.5 }}
                  >
                    {stat.title}
                  </Typography>

                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 800,
                      letterSpacing: -0.5,
                      overflowWrap: "anywhere",
                      mb: 1,
                    }}
                  >
                    {stat.value}
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    {stat.subtitle}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: 46,
                    height: 46,
                    flexShrink: 0,
                    borderRadius: 2.5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: stat.color,
                    backgroundColor: stat.background,
                    "& svg": { fontSize: 24 },
                  }}
                >
                  {stat.icon}
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default BudgetSummary;
