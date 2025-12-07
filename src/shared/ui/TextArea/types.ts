
export interface IProps extends React.HTMLProps<HTMLTextAreaElement> {
  canShowAmount?: boolean
  maxLength?: number
  onChangeValue?: (value: string) => void
}