export interface CreateVehicle {
  brandId?: string;
  modelId?: string;
  versionId?: number;
  type: string;
  yearManufacture: number;
  yearModel: number;
  price: number;
  acceptExchange?: boolean;
  typeExchange?: string;
  fuelType: string;
  color?: string;
  mileage?: number;
  optional?: string[];
  differences?: string[];
  title: string;
  description?: string;
  thumbnail?: string;
  images?: string[];
}
