
export interface IData {
  title: string;
  sum: number;
  value: string;
}

export interface IProps {
  data: IData[];
  onClick?: (value: string) => void;
  selected:string | null;
}