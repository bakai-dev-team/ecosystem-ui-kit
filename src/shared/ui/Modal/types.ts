import { ReactNode } from "react";

export type TProps = {
  isOpen: boolean;
  onClose: () => void;
  label?: string;
  actionIcon?:any;
  actionText?:string;
  text?: string;
  children: ReactNode;
  onActionClick?: () => void;
  className?:string;
};