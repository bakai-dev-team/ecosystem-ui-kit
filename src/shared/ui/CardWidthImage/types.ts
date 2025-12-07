
export interface ItemProps {
  icon: any;
  title: string;
  description: string;
  image: string;
}

export interface IProps {
  goToProduct: () => void;
  item: ItemProps[];
}