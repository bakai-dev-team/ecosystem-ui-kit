import { TAnimatedStatusImgType } from "../../../widgets/AnimatedStatusImg/types";

export  interface  IData {
  id:string;
  logo:string;
  name:string;
  text:string;
  sum:number;
  time:any;
  status?: TAnimatedStatusImgType | undefined;
  type?: "income" | "outcome";
}

export interface IProps {
  item: IData[];
  onClick:(id:string) => void;
}