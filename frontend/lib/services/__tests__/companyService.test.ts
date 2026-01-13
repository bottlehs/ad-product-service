import { companyService } from '../companyService';
import { Company } from '@/types';

// axios 모킹
jest.mock('../../api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
  },
}));

import apiClient from '../../api';

const mockedApiClient = apiClient as jest.Mocked<typeof apiClient>;

describe('companyService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('searchCompanies', () => {
    it('키워드가 있을 때 검색 파라미터를 포함하여 조회한다', async () => {
      const mockCompanies: Company[] = [
        {
          id: 10001,
          name: '놀유니버스 그랜드 호텔',
          type: '호텔',
        },
      ];

      mockedApiClient.get.mockResolvedValue({
        data: {
          success: true,
          data: mockCompanies,
        },
      } as any);

      const result = await companyService.searchCompanies('놀유니버스');

      expect(mockedApiClient.get).toHaveBeenCalledWith('/companies', {
        params: { keyword: '놀유니버스' },
      });
      expect(result).toEqual(mockCompanies);
    });

    it('키워드가 없을 때 파라미터 없이 조회한다', async () => {
      const mockCompanies: Company[] = [];

      mockedApiClient.get.mockResolvedValue({
        data: {
          success: true,
          data: mockCompanies,
        },
      } as any);

      const result = await companyService.searchCompanies();

      expect(mockedApiClient.get).toHaveBeenCalledWith('/companies', {
        params: {},
      });
      expect(result).toEqual(mockCompanies);
    });

    it('빈 문자열 키워드를 정상적으로 처리한다', async () => {
      mockedApiClient.get.mockResolvedValue({
        data: {
          success: true,
          data: [],
        },
      } as any);

      await companyService.searchCompanies('');

      expect(mockedApiClient.get).toHaveBeenCalledWith('/companies', {
        params: { keyword: '' },
      });
    });

    it('API 호출 실패 시 에러를 throw한다', async () => {
      const error = new Error('Network Error');
      mockedApiClient.get.mockRejectedValue(error);

      await expect(companyService.searchCompanies('키워드')).rejects.toThrow('Network Error');
    });
  });
});
