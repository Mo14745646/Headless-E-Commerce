export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface ProductImage {
  id: string;
  url: string;
  isMain: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  sku: string;
  stockQuantity: number;
  imageUrl: string;
  categoryId: string;
  categoryName: string;
  images: ProductImage[];
}

export interface Pagination<T> {
  pageIndex: number;
  pageSize: number;
  count: number;
  data: T[];
}

export interface ProductSpecParams {
  pageIndex?: number;
  pageSize?: number;
  categoryId?: string;
  sort?: string;
  search?: string;
}
