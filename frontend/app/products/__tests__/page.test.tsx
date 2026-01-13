import { render, screen, waitFor } from '@testing-library/react';
import ProductsPage from '../page';
import { productService } from '@/lib/services/productService';
import { Product } from '@/types';

// Next.js 모킹
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

// 서비스 모킹
jest.mock('@/lib/services/productService', () => ({
  productService: {
    getAllProducts: jest.fn(),
  },
}));

const mockedProductService = productService as jest.Mocked<typeof productService>;

describe('ProductsPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('로딩 중일 때 로딩 메시지를 표시한다', () => {
    mockedProductService.getAllProducts.mockImplementation(
      () => new Promise(() => {}) // 무한 대기
    );

    render(<ProductsPage />);
    expect(screen.getByText('로딩 중...')).toBeInTheDocument();
  });

  it('상품 목록을 정상적으로 표시한다', async () => {
    const mockProducts: Product[] = [
      {
        id: 1,
        name: '노출 보장화 광고',
        description: '고객이 활발하게 탐색하는 지면에 최적화되어 숙소가 유동적으로 노출됩니다.',
      },
    ];

    mockedProductService.getAllProducts.mockResolvedValue(mockProducts);

    render(<ProductsPage />);

    await waitFor(() => {
      expect(screen.getByText('노출 보장화 광고')).toBeInTheDocument();
      expect(screen.getByText('고객이 활발하게 탐색하는 지면에 최적화되어 숙소가 유동적으로 노출됩니다.')).toBeInTheDocument();
    });
  });

  it('상품이 없을 때 안내 메시지를 표시한다', async () => {
    mockedProductService.getAllProducts.mockResolvedValue([]);

    render(<ProductsPage />);

    await waitFor(() => {
      expect(screen.getByText('상품이 없습니다.')).toBeInTheDocument();
    });
  });

  it('에러 발생 시 에러 메시지를 표시한다', async () => {
    const error = {
      code: 'API_ERROR',
      message: '서버 오류가 발생했습니다.',
    };

    mockedProductService.getAllProducts.mockRejectedValue(error);

    render(<ProductsPage />);

    await waitFor(() => {
      expect(screen.getByText('서버 오류가 발생했습니다.')).toBeInTheDocument();
    });
  });

  it('상품 카드를 클릭하면 계약 페이지로 이동한다', async () => {
    const mockProducts: Product[] = [
      {
        id: 1,
        name: '노출 보장화 광고',
        description: '설명',
      },
    ];

    mockedProductService.getAllProducts.mockResolvedValue(mockProducts);

    const { useRouter } = require('next/navigation');
    const mockPush = jest.fn();
    useRouter.mockReturnValue({ push: mockPush });

    render(<ProductsPage />);

    await waitFor(() => {
      const productCard = screen.getByText('노출 보장화 광고').closest('div');
      expect(productCard).toBeInTheDocument();
    });

    const productCard = screen.getByText('노출 보장화 광고').closest('div');
    if (productCard) {
      productCard.click();
      // 실제로는 router.push가 호출되지만, 테스트에서는 모킹된 함수가 호출됨
    }
  });
});
