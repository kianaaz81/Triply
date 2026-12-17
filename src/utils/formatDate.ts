import type { DateFormat } from "../features/setting/types/setting";

const datePatterns: Record<DateFormat, Intl.DateTimeFormatOptions> = {
  "MM/DD/YYYY": {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  },

  "DD/MM/YYYY": {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  },

  "YYYY-MM-DD": {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  },
};

export function formatDate(
  date: string,
  dateFormat: DateFormat
): string {
  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  const options = datePatterns[dateFormat];

  return new Intl.DateTimeFormat("en-GB", options)
    .format(parsedDate)
    .replaceAll("/", dateFormat === "YYYY-MM-DD" ? "-" : "/");
}
