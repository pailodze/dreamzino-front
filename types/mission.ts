export interface IMission {
  id: string;
  title: string;
  reward: number;
  bgImage: string;
  objectImage: string;
  objectPosition: { x: number; y: number; width: number; height: number };
  progress?: number;
}
