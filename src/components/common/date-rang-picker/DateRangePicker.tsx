
import { useMemo, useState } from "react";

import {
  Box,
  Button,
  Divider,
  Popover,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { IconButton } from "@mui/material";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import TodayRoundedIcon from "@mui/icons-material/TodayRounded";

import {
  DateCalendar,
  LocalizationProvider,
} from "@mui/x-date-pickers";

import { PickerDay } from "@mui/x-date-pickers/PickerDay";
import type { PickerDayProps } from "@mui/x-date-pickers/PickerDay";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { AdapterDateFnsJalali } from "@mui/x-date-pickers/AdapterDateFnsJalali";

import {
  addMonths,
  format,
  isAfter,
  isBefore,
  isSameDay,
  isWithinInterval,
  startOfDay,
} from "date-fns";

import {
  addMonths as addJalaliMonths,
  format as formatJalali,
} from "date-fns-jalali";

import { faIR } from "date-fns-jalali/locale";

type CalendarType = "jalali" | "gregorian";
type ActiveField = "start" | "end";

export interface DateRangeValue {
  start: string;
  end: string;
}

interface DateRangePickerProps {
  value: DateRangeValue;
  onChange: (value: DateRangeValue) => void;
  calendarType?: CalendarType;
  disablePast?: boolean;
  disableFuture?: boolean;
  disabled?: boolean;
}

interface CalendarPairProps {
  calendarType: CalendarType;
  visibleMonth: Date;
  startDate: Date | null;
  endDate: Date | null;
  hoverDay: Date | null;
  minDate?: Date;
  maxDate?: Date;
  disableFuture: boolean;
  disablePast: boolean;
  onSelect: (date: Date | null) => void;
  onHover: (date: Date | null) => void;
  onMonthChange: (date: Date) => void;
}

const PRIMARY = "#71816B";
const PRIMARY_LIGHT = "rgba(113, 129, 107, 0.14)";

const getLocalDate = (value: string): Date | null => {
  if (!value) return null;

  const [year, month, day] = value.split("-").map(Number);

  if (!year || !month || !day) return null;

  const date = new Date(year, month - 1, day);

  return Number.isNaN(date.getTime()) ? null : date;
};

const toLocalDateString = (date: Date): string => {
  return format(date, "yyyy-MM-dd");
};

const normalizeRange = (
  start: Date | null,
  end: Date | null
) => {
  if (!start || !end) return { start, end };

  if (isAfter(start, end)) {
    return { start: end, end: start };
  }

  return { start, end };
};

const isDateInRange = (
  date: Date,
  start: Date | null,
  end: Date | null,
  hoverDay: Date | null
) => {
  if (!start) return false;

  const rangeEnd = end ?? hoverDay;

  if (!rangeEnd) {
    return isSameDay(date, start);
  }

  const normalized = normalizeRange(start, rangeEnd);

  if (!normalized.start || !normalized.end) return false;

  return isWithinInterval(startOfDay(date), {
    start: startOfDay(normalized.start),
    end: startOfDay(normalized.end),
  });
};

const createRangeDay = (
  start: Date | null,
  end: Date | null,
  hoverDay: Date | null,
  onHover: (date: Date | null) => void
) => {
  const normalized = normalizeRange(start, end ?? hoverDay);

  const RangeDay = (props: PickerDayProps) => {
    const { day, outsideCurrentMonth, ...other } = props;

    const date = day as Date;

    const inRange = isDateInRange(
      date,
      start,
      end,
      hoverDay
    );

    const isSelected =
      (!!start && isSameDay(date, start)) ||
      (!!end && isSameDay(date, end));

    const isFirst =
      !!normalized.start && isSameDay(date, normalized.start);

    const isLast =
      !!normalized.end && isSameDay(date, normalized.end);

    const edgeRadius =
      isFirst && isLast
        ? { borderRadius: "50%" }
        : isFirst
          ? {
              borderTopLeftRadius: "50%",
              borderBottomLeftRadius: "50%",
            }
          : isLast
            ? {
                borderTopRightRadius: "50%",
                borderBottomRightRadius: "50%",
              }
            : { borderRadius: 0 };

    return (
      <PickerDay
        {...other}
        day={day}
        outsideCurrentMonth={outsideCurrentMonth}
        selected={isSelected}
        onMouseEnter={() => onHover(date)}
        sx={{
          ...(inRange && edgeRadius),
          ...(inRange && !isSelected && {
            backgroundColor: PRIMARY_LIGHT,
            borderRadius: 0,
          }),
          ...(isSelected && {
            backgroundColor: `${PRIMARY} !important`,
            color: "#fff !important",
            "&:hover": {
              backgroundColor: `${PRIMARY} !important`,
            },
          }),
          "&:focus": {
            backgroundColor: isSelected ? PRIMARY : PRIMARY_LIGHT,
          },
        }}
      />
    );
  };

  return RangeDay;
};

const CalendarPair = ({
  calendarType,
  visibleMonth,
  startDate,
  endDate,
  hoverDay,
  minDate,
  maxDate,
  disableFuture,
  disablePast,
  onSelect,
  onHover,
  onMonthChange,
}: CalendarPairProps) => {
  const RangeDay = useMemo(
    () =>
      createRangeDay(
        startDate,
        endDate,
        hoverDay,
        onHover
      ),
    [startDate, endDate, hoverDay, onHover]
  );

  const rightMonth =
    calendarType === "jalali"
      ? addJalaliMonths(visibleMonth, 1)
      : addMonths(visibleMonth, 1);

  const today = startOfDay(new Date());

  const shouldDisableDate = (day: Date) => {
    const normalizedDay = startOfDay(day);

    if (disablePast && isBefore(normalizedDay, today)) {
      return true;
    }

    if (disableFuture && isAfter(normalizedDay, today)) {
      return true;
    }

    return false;
  };

  const calendarProps = {
    value: null,
    minDate,
    maxDate,
    shouldDisableDate,
    onChange: onSelect,
    slots: {
      day: RangeDay,
    },
  };

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={1}
      sx={{alignItems:"center"}}
      onMouseLeave={() => onHover(null)}
    >
      <DateCalendar
        {...calendarProps}
        referenceDate={visibleMonth}
        onMonthChange={(date) => onMonthChange(date as Date)}
      />

      <DateCalendar
        {...calendarProps}
        referenceDate={rightMonth}
        onMonthChange={(date) => {
          const previousMonth =
            calendarType === "jalali"
              ? addJalaliMonths(date as Date, -1)
              : addMonths(date as Date, -1);

          onMonthChange(previousMonth);
        }}
      />
    </Stack>
  );
};

export default function DateRangePicker({
  value,
  onChange,
  calendarType = "gregorian",
  disablePast = true,
  disableFuture = false,
  disabled = false,
}: DateRangePickerProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [activeField, setActiveField] = useState<ActiveField>("start");
  const [draftStart, setDraftStart] = useState<Date | null>(null);
  const [draftEnd, setDraftEnd] = useState<Date | null>(null);
  const [hoverDay, setHoverDay] = useState<Date | null>(null);
  const [visibleMonth, setVisibleMonth] = useState(new Date());
  const [activeCalendar, setActiveCalendar] =
    useState<CalendarType>(calendarType);

  const startDate = getLocalDate(value.start);
  const endDate = getLocalDate(value.end);

  const open = Boolean(anchorEl);

  const formatDate = (date: Date | null) => {
    if (!date) return "";

    return activeCalendar === "jalali"
      ? formatJalali(date, "yyyy/MM/dd", { locale: faIR })
      : format(date, "MMM dd, yyyy");
  };

  const handleOpen = (
    event: React.MouseEvent<HTMLElement>,
    field: ActiveField
  ) => {
    if (disabled) return;

    if (field === "end" && !startDate) return;

    setDraftStart(startDate);
    setDraftEnd(endDate);
    setHoverDay(null);
    setActiveField(field);
    setActiveCalendar(calendarType);
    setVisibleMonth(startDate ?? new Date());
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setHoverDay(null);
    setDraftStart(null);
    setDraftEnd(null);
  };

  const handleSelect = (date: Date | null) => {
    if (!date) return;

    const selectedDate = startOfDay(date);

    if (activeField === "start") {
      setDraftStart(selectedDate);
      setDraftEnd(null);
      setActiveField("end");
      setVisibleMonth(selectedDate);
      return;
    }

    const normalized = normalizeRange(draftStart, selectedDate);

    setDraftStart(normalized.start);
    setDraftEnd(normalized.end);
    setHoverDay(null);
  };

  const handleToday = () => {
    const today = startOfDay(new Date());

    if (activeField === "start" || !draftStart) {
      setDraftStart(today);
      setDraftEnd(null);
      setActiveField("end");
      setVisibleMonth(today);
      return;
    }

    const normalized = normalizeRange(draftStart, today);

    setDraftStart(normalized.start);
    setDraftEnd(normalized.end);
  };

  const handleConfirm = () => {
    if (!draftStart || !draftEnd) return;

    onChange({
      start: toLocalDateString(draftStart),
      end: toLocalDateString(draftEnd),
    });

    handleClose();
  };

  const handleClear = () => {
    onChange({
      start: "",
      end: "",
    });

    handleClose();
  };

  const isValidRange = Boolean(
    draftStart &&
      draftEnd &&
      !isSameDay(draftStart, draftEnd) &&
      isAfter(draftEnd, draftStart)
  );

  const CalendarContent = (
    <Box
      sx={{
        width: isMobile ? 330 : 680,
        maxWidth: "95vw",
        bgcolor: "background.paper",
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <Stack
        direction="row"
        sx={{ px: 2, py: 1.5  , alignItems:"center" , justifyContent:"space-between"}}
      >
        <Button
          size="small"
          startIcon={<TodayRoundedIcon />}
          onClick={handleToday}
          sx={{ color: PRIMARY }}
        >
          Today
        </Button>

        <Button
          size="small"
          onClick={() =>
            setActiveCalendar((current) =>
              current === "jalali" ? "gregorian" : "jalali"
            )
          }
          sx={{ color: "text.secondary" }}
        >
          {activeCalendar === "jalali"
            ? "Gregorian"
            : "Jalali"}
        </Button>
      </Stack>

      <Divider />

      {activeCalendar === "jalali" ? (
        <LocalizationProvider
          dateAdapter={AdapterDateFnsJalali}
          adapterLocale={faIR}
        >
          <CalendarPair
            calendarType="jalali"
            visibleMonth={visibleMonth}
            startDate={draftStart}
            endDate={draftEnd}
            hoverDay={hoverDay}
            disablePast={disablePast}
            disableFuture={disableFuture}
            onSelect={handleSelect}
            onHover={setHoverDay}
            onMonthChange={setVisibleMonth}
          />
        </LocalizationProvider>
      ) : (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <CalendarPair
            calendarType="gregorian"
            visibleMonth={visibleMonth}
            startDate={draftStart}
            endDate={draftEnd}
            hoverDay={hoverDay}
            disablePast={disablePast}
            disableFuture={disableFuture}
            onSelect={handleSelect}
            onHover={setHoverDay}
            onMonthChange={setVisibleMonth}
          />
        </LocalizationProvider>
      )}

      <Divider />

      <Stack
        direction="row"
        spacing={2}
        sx={{ p: 2  , justifyContent:"space-between" , alignItems:"center"}}
      >
        <Box>
          <Typography variant="caption" color="text.secondary">
            Selected dates
          </Typography>

          <Typography variant="body2" sx={{fontWeight:700}}>
            {formatDate(draftStart) || "Start"} –{" "}
            {formatDate(draftEnd) || "End"}
          </Typography>
        </Box>

        <Stack direction="row" spacing={1}>
          <Button
            color="inherit"
            size="small"
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            size="small"
            disabled={!isValidRange}
            onClick={handleConfirm}
            sx={{
              bgcolor: PRIMARY,
              "&:hover": { bgcolor: "#4F604A" },
            }}
          >
            Apply
          </Button>
        </Stack>
      </Stack>
    </Box>
  );

return (
  <>
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      sx={{ width: "100%" , alignItems:"center" }}
    >
      <TextField
        fullWidth
        label="Start Date"
        value={formatDate(startDate)}
        placeholder="Select start date"
        onClick={(event) => handleOpen(event, "start")}
        disabled={disabled}
        slotProps={{
          input: {
            readOnly: true,
            endAdornment: (
              <CalendarMonthRoundedIcon
                sx={{
                  color: "text.secondary",
                  fontSize: 20,
                }}
              />
            ),
          },
        }}
        sx={{ flex: 1 }}
      />

      <TextField
        fullWidth
        label="End Date"
        value={formatDate(endDate)}
        placeholder="Select end date"
        onClick={(event) => handleOpen(event, "end")}
        disabled={disabled || !startDate}
        slotProps={{
          input: {
            readOnly: true,
            endAdornment: (
              <CalendarMonthRoundedIcon
                sx={{
                  color: "text.secondary",
                  fontSize: 20,
                }}
              />
            ),
          },
        }}
        sx={{ flex: 1 }}
      />

{(value.start || value.end) && (
  <IconButton
    size="small"
    onClick={handleClear}
    disabled={disabled}
    aria-label="Clear dates"
    sx={{
      flexShrink: 0,
      width: 36,
      height: 36,
      alignSelf: "center",
      color: "text.secondary",
      "&:hover": {
        color: "error.main",
        backgroundColor: "rgba(211, 47, 47, 0.06)",
      },
    }}
  >
    <CloseRoundedIcon fontSize="small" />
  </IconButton>
)}
    </Stack>

    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={handleClose}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "left",
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: "left",
      }}
      slotProps={{
        paper: {
          sx: {
            mt: 1,
            borderRadius: 3,
            boxShadow: "0 16px 45px rgba(41,45,40,0.14)",
          },
        },
      }}
    >
      {CalendarContent}
    </Popover>
  </>
);
}
