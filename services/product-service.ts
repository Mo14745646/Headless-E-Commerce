import api from '@/lib/api-client';
import { Product, Category, Pagination, ProductSpecParams } from '@/types/api';

export interface CreateProductDto {
  name: string;
  description: string;
  price: number;
  sku: string;
  stockQuantity: number;
  imageUrl: string;
  categoryId: string;
}

export interface UpdateProductDto extends Partial<CreateProductDto> {}

export const productService = {
  getProducts: async (params: ProductSpecParams) => {
    const response = await api.get<Pagination<Product>>('/products', {
      params: {
        pageIndex: params.pageIndex,
        pageSize: params.pageSize,
        categoryId: params.categoryId,
        sort: params.sort,
        search: params.search,
      },
    });
    return response.data;
  },

  getProduct: async (id: string) => {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  },

  getCategories: async () => {
    const response = await api.get<Category[]>('/categories');
    return response.data;
  },

  createProduct: async (data: CreateProductDto) => {
    const response = await api.post<Product>('/products', data);
    return response.data;
  },

  updateProduct: async (id: string, data: UpdateProductDto) => {
    const response = await api.put<Product>(`/products/${id}`, data);
    return response.data;
  },

  deleteProduct: async (id: string) => {
    await api.delete(`/products/${id}`);
  },
};
