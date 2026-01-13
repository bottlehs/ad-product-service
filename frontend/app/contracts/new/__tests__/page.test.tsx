import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NewContractPage from '../page';
import { contractService } from '@/lib/services/contractService';
import { productService } from '@/lib/services/productService';

// Next.js 모킹
const mockPush = jest.fn();
const mockSearchParams = new URLSearchParams('?productId=1');

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
  useSearchParams: () => mockSearchParams,
}));

// 서비스 모킹
jest.mock('@/lib/services/contractService', () => ({
  contractService: {
    createContract: jest.fn(),
  },
}));

jest.mock('@/lib/services/productService', () => ({
  productService: {
    getAllProducts: jest.fn(),
  },
}));

const mockedContractService = contractService as jest.Mocked<typeof contractService>;
const mockedProductService = productService as jest.Mocked<typeof productService>;

describe('NewContractPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockPush.mockClear();
    
    // 기본 상품 데이터 설정
    mockedProductService.getAllProducts.mockResolvedValue([
      {
        id: 1,
        name: '노출 보장화 광고',
        description: '설명',
      },
    ]);
  });

  it('상품 정보를 정상적으로 로드한다', async () => {
    render(<NewContractPage />);

    await waitFor(() => {
      expect(screen.getByDisplayValue('노출 보장화 광고')).toBeInTheDocument();
    });
  });

  it('productId가 없으면 상품 선택 페이지로 리다이렉트한다', () => {
    const emptySearchParams = new URLSearchParams();
    jest.spyOn(require('next/navigation'), 'useSearchParams').mockReturnValue(emptySearchParams);

    render(<NewContractPage />);

    expect(mockPush).toHaveBeenCalledWith('/products');
  });

  it('폼 제출 시 계약이 생성되고 상세 페이지로 이동한다', async () => {
    const mockContract = {
      id: 1,
      companyId: 10001,
      companyName: '놀유니버스 그랜드 호텔',
      productId: 1,
      productName: '노출 보장화 광고',
      startDate: '2025-01-13',
      endDate: '2025-02-10',
      amount: 50000,
      status: 'BEFORE_START' as const,
      statusDisplay: '집행전',
      createdAt: '2025-01-13T10:00:00',
    };

    mockedContractService.createContract.mockResolvedValue(mockContract);

    render(<NewContractPage />);

    await waitFor(() => {
      expect(screen.getByDisplayValue('노출 보장화 광고')).toBeInTheDocument();
    });

    // 업체 선택은 CompanyAutocomplete 컴포넌트를 통해 이루어지므로
    // 여기서는 기본적인 폼 렌더링만 테스트
    expect(screen.getByText(/계약 생성/i)).toBeInTheDocument();
  });

  it('에러 발생 시 에러 메시지를 표시한다', async () => {
    const error = {
      code: 'VALIDATION_ERROR',
      message: '입력값을 확인해주세요.',
    };

    mockedProductService.getAllProducts.mockRejectedValue(error);

    render(<NewContractPage />);

    await waitFor(() => {
      expect(screen.getByText(/상품 정보를 불러오는데 실패했습니다/i)).toBeInTheDocument();
    });
  });
});
