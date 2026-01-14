export interface ItemProps {
  label:string;
  value:string;
  checked:boolean;

}
export  interface  IProps {
  item:ItemProps[];
  onActionClick?:() => void;
  className?:string;
  onChange:(id: string, value: boolean ) => void;
}
