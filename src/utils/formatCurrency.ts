import type { Currency } from "../features/setting/types/setting";

const currencyLocales: Record<Currency, string> = {
  USD: "en-US",
  EUR: "de-DE",
  GBP: "en-GB",
  IRR: "fa-IR",
};

export function formatCurrency(
  amount: number,
  currency: Currency
): string {
  return new Intl.NumberFormat(currencyLocales[currency], {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "IRR" ? 0 : 2,
  }).format(amount);
}
