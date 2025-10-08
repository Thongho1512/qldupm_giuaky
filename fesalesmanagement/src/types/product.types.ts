export interface ProductResponse {
  id: number;
  name: string;
  description?: string;
  price?: number;
  imageUrl?: string;
  categoryId?: number;
  categoryName?: string;
  stock: number;
  status?: 'ACTIVE' | 'INACTIVE' | 'OUT_OF_STOCK' | string;
  createdAt?: string;
}

export interface ProductRequest {
  name: string;
  description?: string;
  price?: number;
  categoryId?: number;
  categoryName?: string;
  stock?: number;
  status?: 'ACTIVE' | 'INACTIVE' | 'OUT_OF_STOCK' | string;
  imageUrl?: string;
}
