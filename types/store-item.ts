export interface IStoreItem {
  id: string;
  type: "freespins" | "bonus" | "cashspins" | "cash";
  title: string;
  subtitle: string;
  provider?: string;
  imageUrl?: string;
  imageBgColor: string;
  cost: number;
  spins?: number;
  bet?: string;
  wager: string;
}
