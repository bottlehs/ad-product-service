import { contractService } from '../contractService';
import { Contract, ContractCreateRequest, ContractListRequest } from '@/types';

// axios 모킹
jest.mock('../../api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
  },
}));

import apiClient from '../../api';

const mockedApiClient = apiClient as jest.Mocked<typeof apiClient>;

describe('contractService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createContract', () => {
    it('계약을 정상적으로 생성한다', async () => {
      const request: ContractCreateRequest = {
        companyId: 10001,
        productId: 1,
        startDate: '2025-01-13',
        endDate: '2025-02-10',
        amount: 50000,
      };

      const mockContract: Contract = {
        id: 1,
        companyId: 10001,
        companyName: '놀유니버스 그랜드 호텔',
        productId: 1,
        productName: '노출 보장화 광고',
        startDate: '2025-01-13',
        endDate: '2025-02-10',
        amount: 50000,
        status: 'BEFORE_START',
        statusDisplay: '집행전',
        createdAt: '2025-01-13T10:00:00',
      };

      mockedApiClient.post.mockResolvedValue({
        data: {
          success: true,
          data: mockContract,
        },
      } as any);

      const result = await contractService.createContract(request);

      expect(mockedApiClient.post).toHaveBeenCalledWith('/contracts', request);
      expect(result).toEqual(mockContract);
    });

    it('API 호출 실패 시 에러를 throw한다', async () => {
      const request: ContractCreateRequest = {
        companyId: 10001,
        productId: 1,
        startDate: '2025-01-13',
        endDate: '2025-02-10',
        amount: 50000,
      };

      const error = new Error('Network Error');
      mockedApiClient.post.mockRejectedValue(error);

      await expect(contractService.createContract(request)).rejects.toThrow('Network Error');
    });
  });

  describe('getContract', () => {
    it('계약을 정상적으로 조회한다', async () => {
      const mockContract: Contract = {
        id: 1,
        companyId: 10001,
        companyName: '놀유니버스 그랜드 호텔',
        productId: 1,
        productName: '노출 보장화 광고',
        startDate: '2025-01-13',
        endDate: '2025-02-10',
        amount: 50000,
        status: 'IN_PROGRESS',
        statusDisplay: '진행중',
        createdAt: '2025-01-13T10:00:00',
      };

      mockedApiClient.get.mockResolvedValue({
        data: {
          success: true,
          data: mockContract,
        },
      } as any);

      const result = await contractService.getContract(1);

      expect(mockedApiClient.get).toHaveBeenCalledWith('/contracts/1');
      expect(result).toEqual(mockContract);
    });

    it('API 호출 실패 시 에러를 throw한다', async () => {
      const error = new Error('Network Error');
      mockedApiClient.get.mockRejectedValue(error);

      await expect(contractService.getContract(1)).rejects.toThrow('Network Error');
    });
  });

  describe('getContracts', () => {
    it('기본 파라미터로 계약 목록을 조회한다', async () => {
      const request: ContractListRequest = {};

      mockedApiClient.get.mockResolvedValue({
        data: {
          success: true,
          data: {
            content: [],
            page: 0,
            size: 5,
            totalElements: 0,
            totalPages: 0,
          },
        },
      } as any);

      await contractService.getContracts(request);

      expect(mockedApiClient.get).toHaveBeenCalledWith('/contracts', {
        params: {
          page: 0,
          size: 5,
        },
      });
    });

    it('모든 검색 조건을 포함하여 조회한다', async () => {
      const request: ContractListRequest = {
        companyId: 10001,
        statuses: ['BEFORE_START', 'IN_PROGRESS'],
        startDate: '2025-01-01',
        endDate: '2025-12-31',
        page: 0,
        size: 5,
      };

      mockedApiClient.get.mockResolvedValue({
        data: {
          success: true,
          data: {
            content: [],
            page: 0,
            size: 5,
            totalElements: 0,
            totalPages: 0,
          },
        },
      } as any);

      await contractService.getContracts(request);

      expect(mockedApiClient.get).toHaveBeenCalledWith('/contracts', {
        params: {
          page: 0,
          size: 5,
          companyId: 10001,
          statuses: 'BEFORE_START,IN_PROGRESS',
          startDate: '2025-01-01',
          endDate: '2025-12-31',
        },
      });
    });

    it('빈 상태 배열을 빈 문자열로 전송한다', async () => {
      const request: ContractListRequest = {
        statuses: [],
      };

      mockedApiClient.get.mockResolvedValue({
        data: {
          success: true,
          data: {
            content: [],
            page: 0,
            size: 5,
            totalElements: 0,
            totalPages: 0,
          },
        },
      } as any);

      await contractService.getContracts(request);

      expect(mockedApiClient.get).toHaveBeenCalledWith('/contracts', {
        params: {
          page: 0,
          size: 5,
          statuses: '',
        },
      });
    });

    it('statuses가 undefined일 때 파라미터에 포함하지 않는다', async () => {
      const request: ContractListRequest = {
        statuses: undefined,
      };

      mockedApiClient.get.mockResolvedValue({
        data: {
          success: true,
          data: {
            content: [],
            page: 0,
            size: 5,
            totalElements: 0,
            totalPages: 0,
          },
        },
      } as any);

      await contractService.getContracts(request);

      expect(mockedApiClient.get).toHaveBeenCalledWith('/contracts', {
        params: {
          page: 0,
          size: 5,
        },
      });
    });

    it('API 호출 실패 시 에러를 throw한다', async () => {
      const request: ContractListRequest = {};
      const error = new Error('Network Error');
      mockedApiClient.get.mockRejectedValue(error);

      await expect(contractService.getContracts(request)).rejects.toThrow('Network Error');
    });
  });
});
