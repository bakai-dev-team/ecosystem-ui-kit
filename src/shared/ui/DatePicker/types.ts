
export interface DateRange {
  startDate: Date | null;
  endDate: Date | null;
}

export interface DatePickerProps {
  onDateRangeChange: (range: DateRange) => void;
  className?: string;
}