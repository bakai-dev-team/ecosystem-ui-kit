import { ICON_TYPES } from "../../shared/assets/icons/types";

export interface IProps {
  icon: keyof typeof ICON_TYPES;
  title: string;
  subtitle: string;
  total?: string;
}