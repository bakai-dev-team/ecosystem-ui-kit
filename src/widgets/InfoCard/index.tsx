import { IonCard, IonCardContent } from '@ionic/react';
import './styles.scss';
import { Icon } from '../../shared/assets/icons/Icon';
import {IProps} from "./types"

export const InfoCard = ({ icon, title, subtitle, total }:IProps) => {
  return (
    <IonCard className="info-card bg">
      <IonCardContent className="info-card__content">
        <div className="progress">
          <div className="info-card__icon">
            <Icon type={icon} className="info-card__icon__element" />
          </div>
        </div>
        <div className="info-card__title">{title}</div>
        <div className="info-card__subtitle">
          {subtitle} {total && <span className="info-card__total">{total}</span>}
        </div>
      </IonCardContent>
    </IonCard>
  );
};