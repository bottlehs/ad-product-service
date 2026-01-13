import apiClient from '../api';
import { ApiResponse, Company } from '@/types';

export const companyService = {
  searchCompanies: async (keyword?: string): Promise<Company[]> => {
    const params = keyword ? { keyword } : {};
    const response = await apiClient.get<ApiResponse<Company[]>>('/companies', { params });
    return response.data.data;
  },
};

