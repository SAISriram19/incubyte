export interface Sweet {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
  created_at: Date;
  updated_at: Date;
}

export interface CreateSweetDTO {
  name: string;
  category: string;
  price: number;
  quantity: number;
}

export interface UpdateSweetDTO {
  name?: string;
  category?: string;
  price?: number;
  quantity?: number;
}

export interface SearchSweetParams {
  name?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
}
