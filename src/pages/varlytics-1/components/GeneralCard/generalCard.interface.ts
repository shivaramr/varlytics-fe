export interface GeneralCardItem {
  name: string;
  value: string | number | undefined;
  info?: string;
}

export interface GeneralCardProps {
  item: GeneralCardItem;
}

