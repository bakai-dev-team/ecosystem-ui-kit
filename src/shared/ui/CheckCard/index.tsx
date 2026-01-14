import "./styles.scss";
import { AnimatedStatusImg } from "../../../widgets/AnimatedStatusImg";
import {MoneyHelper} from "../../libs/utils/MoneyHelper"
import {IProps} from "./types"
import { useEffect, useRef, useState } from "react";
import { formatFullDateTime } from "../../libs/utils/time";

export const CheckCard= (props: IProps) => {
  const {
    status = "error",
    text = "Исполнен!",
    amount = 2465,
    type = "ОСАГО",
    number = "2835001982815540",
    date = new Date(),
  } = props;

  const dividersRef = useRef<HTMLDivElement | null>(null);
  const [count, setCount] = useState(0);


  useEffect(() => {
    const el = dividersRef.current;
    if (!el) return;

    const update = () => {
      requestAnimationFrame(() => {
        const width = el.offsetWidth;
        const itemWidth = 15 + 4;
        setCount(Math.floor(width / itemWidth));
      });
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);


console.log(count,'count>>')
  return (
    <div className="check-card">
      <div className="check-card__header">
        <AnimatedStatusImg status={status} />
        <div className="check-card__status">{text}</div>
        <div className="check-card__amount">{MoneyHelper.toHumanizedSum(amount ?? 0)} с</div>
      </div>
      <div ref={dividersRef} className="check-card__dividers">
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="check-card__divider"></div>
        ))}
      </div>

      <div className="check-card__details">
        <div className="check-card__type">{type}</div>
        <div className="check-card__number">{number}</div>
        <div className="check-card__date">{formatFullDateTime(date)}</div>
      </div>
    </div>
  );
};
