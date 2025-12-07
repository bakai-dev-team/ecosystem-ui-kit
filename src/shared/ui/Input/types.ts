
export type ITextFieldTypes =
  | "date"
  | "email"
  | "number"
  | "password"
  | "search"
  | "tel"
  | "text"
  | "url"
  | "time"
  | "week"
  | "month"
  | "datetime-local";

export interface IProps {
  preIcon?: any;
  postIcon?: any;
  placeholder?: string;
  error?: string;
  type?: ITextFieldTypes;
  clearInput?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  onPostIconClick?: () => void;
  label?:string;
  labelPlacement?:"fixed" | "start" | "end" | "floating" | "stacked" | undefined;
}