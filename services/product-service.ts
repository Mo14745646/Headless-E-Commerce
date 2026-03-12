import api from '@/lib/api-client';
import { Product, Category, Pagination, ProductSpecParams } from '@/types/api';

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
};
