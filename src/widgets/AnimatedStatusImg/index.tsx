import Lottie from "lottie-react";
import { animations } from "../../shared/assets/animations";
import "./styles.scss";
import  {IProps} from "./types"



const { success, in_progress, confirm_payment, error } = animations;


const statusMap = {
  success,
  error,
  in_progress,
  confirm_payment,
} as const;

const sizeMap = {
  sm: 20,
  md: 48,
  lg: 64,
} as const;

export const AnimatedStatusImg = ({
  status,
  loop = false,
  size = "md",
}: IProps) => (
  <Lottie
    className="animated_status"
    animationData={statusMap[status]}
    loop={loop}
    style={{
      width: sizeMap[size],
      height: sizeMap[size],
    }}
  />
);
