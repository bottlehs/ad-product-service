import axios from 'axios';
import { productService } from '../productService';
import { Product } from '@/types';

// axios 모킹
jest.mock('../../api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
  },
}));

import apiClient from '../../api';

const mockedApiClient = apiClient as jest.Mocked<typeof apiClient>;

describe('productService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getAllProducts', () => {
    it('상품 목록을 정상적으로 조회한다', async () => {
      const mockProducts: Product[] = [
        {
          id: 1,
          name: '노출 보장화 광고',
          description: '고객이 활발하게 탐색하는 지면에 최적화되어 숙소가 유동적으로 노출됩니다.',
        },
      ];

      mockedApiClient.get.mockResolvedValue({
        data: {
          success: true,
          data: mockProducts,
        },
      } as any);

      const result = await productService.getAllProducts();

      expect(mockedApiClient.get).toHaveBeenCalledWith('/products');
      expect(result).toEqual(mockProducts);
    });

    it('API 호출 실패 시 에러를 throw한다', async () => {
      const error = new Error('Network Error');
      mockedApiClient.get.mockRejectedValue(error);

      await expect(productService.getAllProducts()).rejects.toThrow('Network Error');
    });

    it('빈 배열을 정상적으로 처리한다', async () => {
      mockedApiClient.get.mockResolvedValue({
        data: {
          success: true,
          data: [],
        },
      } as any);

      const result = await productService.getAllProducts();

      expect(result).toEqual([]);
    });
  });
});
