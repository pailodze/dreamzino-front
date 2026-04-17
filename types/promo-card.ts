export interface IPromoCardData {
  id: string;
  badge: string;
  title: string;
  subtitle?: string;
  bgImage: string;
  objectImage: string;
  buttonLabel: string;
  onAction?: () => void;
}
