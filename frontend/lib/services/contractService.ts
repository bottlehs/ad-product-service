import apiClient from '../api';
import {
  ApiResponse,
  Contract,
  ContractCreateRequest,
  ContractListRequest,
  ContractListResponse,
} from '@/types';

export const contractService = {
  createContract: async (request: ContractCreateRequest): Promise<Contract> => {
    const response = await apiClient.post<ApiResponse<Contract>>('/contracts', request);
    return response.data.data;
  },

  getContract: async (id: number): Promise<Contract> => {
    const response = await apiClient.get<ApiResponse<Contract>>(`/contracts/${id}`);
    return response.data.data;
  },

  getContracts: async (request: ContractListRequest): Promise<ContractListResponse> => {
    const params: Record<string, any> = {
      page: request.page ?? 0,
      size: request.size ?? 5,
    };

    if (request.companyId) {
      params.companyId = request.companyId;
    }
    // 빈 배열도 전송하여 0건 조회되도록 함
    if (request.statuses !== undefined) {
      params.statuses = request.statuses.length > 0 ? request.statuses.join(',') : '';
    }
    if (request.startDate) {
      params.startDate = request.startDate;
    }
    if (request.endDate) {
      params.endDate = request.endDate;
    }

    const response = await apiClient.get<ApiResponse<ContractListResponse>>('/contracts', {
      params,
    });
    return response.data.data;
  },
};

