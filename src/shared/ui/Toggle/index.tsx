import { IonToggle } from "@ionic/react";
import clsx from "clsx";
import "./styles.scss";
import  {IProps} from "./types"



export const Toggle = (props: IProps) => {
  const { checked, text, size = "md", onChange } = props;

  return (
    <div className={clsx("toggle", `toggle--${size}`)}>
      {text && <p>{text}</p>}
      <IonToggle
        aria-label="Primary toggle"
        checked={checked}
        onIonChange={onChange}
      />
    </div>
  );
};
