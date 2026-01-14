import { ICON_TYPES } from "../../assets/icons/types";
import "./styles.scss";
import { Icon } from "../../assets/icons/Icon";
import {IProps} from "./types"

export const PaymentDetailsButton = ({ label, onClick }:IProps) => {
  return (
    <div className="payment-details-button" onClick={onClick}>
      <div className="payment-details-button__label">{label}</div>
      <Icon className="payment-details-button__icon" type={ICON_TYPES.arrowRight} />
    </div>
  );
};
