
export interface Option {
  value: string;
  label: string;
  icon?: any;
}

export interface OwnerSelectorProps {
  options?: Option[];
  icon_color?: string;
  onClick?: (value: string) => void;
}