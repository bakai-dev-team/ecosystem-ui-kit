
export type IAccountCard = {
  name: string;
  imageName: string;
  accountNo?: string;
  currencyID?: number;
  cardPan?: string;
  balance?: number;
};

export type IProps = {
  accounts: IAccountCard[];
  selectedId: string | null;
  onSelect: (account: IAccountCard) => void;
  hideBalance?: boolean;
  isLoading?: boolean;
};