import {
    IonItem,
    IonLabel,
    IonInput,
} from "@ionic/react"
import  {IProps} from "./types"
import "./styles.scss"
import {SomSpan} from "../SomSpan";



export const AmountInput = (
    {
        label,
        amount,
        onAmountChange,
        error,
    }:IProps,
) => {
    return (
        <IonItem className={`wrapper ${error && "error"}`}>

            <div className="amount-wrapper">
                <IonInput
                    className="amount-input"
                    type="number"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={amount}
                    min={0}
                    placeholder=""
                    onIonInput={(e: any) => onAmountChange(e.target.value)}
                />
            </div>
                <IonLabel className="label">
                    <p>{label} {amount} {<SomSpan/>}</p>
                </IonLabel>

        </IonItem>
    )
}