
export interface IData {
  id: string;
  name: string;
  sum: number;
  logo: any;
}

export interface IProps {
  data: IData[];
  onClick: (value: string) => void;
  selectable?: boolean;
  checkedItems?: string[];
  onCheckChange?: (id: string, checked: boolean) => void;
}