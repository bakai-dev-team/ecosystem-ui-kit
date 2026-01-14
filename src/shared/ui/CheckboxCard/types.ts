
export type TItem = {
  id?: string;
  label?: string;
  subtitle?: string;
  checked?: boolean;
};

export interface CheckboxCardProps {
  item?: TItem[];
  onChange?: (id:string,checked: boolean) => void;
  className?: string;
}