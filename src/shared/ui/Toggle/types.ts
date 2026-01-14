 export interface IProps {
  checked?: boolean;
  text?: string;
  size?: "sm" | "md" | "lg";
  onChange?: (event: CustomEvent) => void;
}