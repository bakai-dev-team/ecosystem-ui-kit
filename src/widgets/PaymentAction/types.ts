export type TPaymentActionType = "autopayment" | "templates" | "retry"

export interface IProps {
  type: TPaymentActionType
  onPaymentActionClick?: () => void
}