import { TAnimatedStatusImgType } from "../../../widgets/AnimatedStatusImg/types";


export interface IProps {
  status: TAnimatedStatusImgType;
  text: string;
  amount: number;
  type?: string;
  number?: string;
  date?: string;
}