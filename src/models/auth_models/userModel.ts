export interface Product {
  tenant_name: string;
  tenant_id: string;
  permission: string[];
}

export interface User {
  name: string;
  email: string;
  type: number;
  products: Product[];
}