export type IProps = {
  label?: string;
  amount: string | number;
  onAmountChange: (value: string) => void;
  error?: boolean;
};