import apiClient from '../api';
import { ApiResponse, Product } from '@/types';

export const productService = {
  getAllProducts: async (): Promise<Product[]> => {
    const response = await apiClient.get<ApiResponse<Product[]>>('/products');
    return response.data.data;
  },
};

