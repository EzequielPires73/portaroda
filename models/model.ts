import { Brand } from "./brand";

export interface Model {
  id: number;
  name: string;
  fipeValue?: string;
  apiValue?: number;
  brand: Brand;
}
