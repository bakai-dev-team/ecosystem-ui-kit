import "./styles.scss";
import {IProps} from "./types"


export const TermCard = <T,>(props: IProps<T>) => {
  const selectedValue = props.selectedValue ?? null;
  return (
    <div className="insurance-term-card">
      {props.text && <div className="insurance-term-card__title">{props.text}</div>}

      {props.data && props.data.length > 0 && (
        <div className="insurance-term-card__list">
          {props.data.map((item, index) => {
            const isSelected = item.value === selectedValue;
            return (
              <div
                key={index}
                className={`insurance-term-card__item ${isSelected ? "selected" : ""}`}
                onClick={() => props.onSelect?.(item.value)}
              >
                {item.label}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
