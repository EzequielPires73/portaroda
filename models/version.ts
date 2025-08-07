import { Brand } from "./brand";

export interface Version {
  id: number;
  name: string;
  fipeValue?: string;
  apiValue?: number;
  brand: Brand;
}
