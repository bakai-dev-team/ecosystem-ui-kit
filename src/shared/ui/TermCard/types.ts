export interface Item<T> {
  label: string;
  value: T;
}

export interface IProps<T> {
  text?: string;
  data?: Item<T>[];
  selectedValue?: T | null;
  onSelect?: (value: T) => void;
}