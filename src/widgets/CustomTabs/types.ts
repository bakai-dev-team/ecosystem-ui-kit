
export interface IProps {
  data: {
    value: string
    label: string
  }[]
  value: string
  onChange: (value: string) => void
}