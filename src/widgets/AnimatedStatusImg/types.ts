
export type TAnimatedStatusImgType =
  | "success"
  | "error"
  | "in_progress"
  | "confirm_payment";
export type TAnimatedStatusSize = "sm" | "md" | "lg";


export interface IProps {
  status: TAnimatedStatusImgType;
  loop?: boolean;
  size?: TAnimatedStatusSize;
}