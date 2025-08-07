import { Model } from "./model";
import { Version } from "./version";

export interface Vehicle {
  id: string;
  type: string;
  model: Model;
  version: Version;
  yearManufacture: number;
  yearModel: number;
  price: number;
  acceptExchange: boolean;
  typeExchange: string;
  fuelType: string;
  color?: string;
  mileage: number;
  optional?: string[];
  differences?: string[];
  title: string;
  description?: string;
  thumbnail?: string;
  images?: string[];
}
