export interface Option {
  value: string;
  label: string;
}

export interface UsagePurposeSelectorProps {
  options: Option[];
  selected?: string;
  onSelect?: (value: string) => void;
  className?: string;
}