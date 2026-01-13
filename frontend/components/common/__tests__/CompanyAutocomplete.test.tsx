import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CompanyAutocomplete from '../CompanyAutocomplete';
import apiClient from '@/lib/api';
import { Company } from '@/types';

// API 모킹
jest.mock('@/lib/api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
  },
}));

const mockedApiClient = apiClient as jest.Mocked<typeof apiClient>;

describe('CompanyAutocomplete', () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('기본 렌더링이 정상적으로 동작한다', () => {
    render(<CompanyAutocomplete onChange={mockOnChange} />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('value prop이 있으면 입력 필드에 표시된다', () => {
    const company: Company = {
      id: 10001,
      name: '놀유니버스 그랜드 호텔',
      type: '호텔',
    };

    render(<CompanyAutocomplete value={company} onChange={mockOnChange} />);
    expect(screen.getByDisplayValue('놀유니버스 그랜드 호텔')).toBeInTheDocument();
  });

  it('키워드 입력 시 debounce 후 API를 호출한다', async () => {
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

    render(<CompanyAutocomplete onChange={mockOnChange} />);
    const input = screen.getByRole('textbox');

    await userEvent.type(input, '놀유니버스');

    // debounce 대기
    jest.advanceTimersByTime(300);

    await waitFor(() => {
      expect(mockedApiClient.get).toHaveBeenCalledWith('/companies', {
        params: { keyword: '놀유니버스' },
        signal: expect.any(AbortSignal),
      });
    });
  });

  it('최소 글자 수 미만일 때 API를 호출하지 않는다', async () => {
    render(<CompanyAutocomplete onChange={mockOnChange} />);
    const input = screen.getByRole('textbox');

    await userEvent.type(input, '놀');

    jest.advanceTimersByTime(300);

    await waitFor(() => {
      expect(mockedApiClient.get).not.toHaveBeenCalled();
    });
  });

  it('검색 결과를 클릭하면 onChange가 호출된다', async () => {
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

    render(<CompanyAutocomplete onChange={mockOnChange} />);
    const input = screen.getByRole('textbox');

    await userEvent.type(input, '놀유니버스');
    jest.advanceTimersByTime(300);

    await waitFor(() => {
      expect(screen.getByText('놀유니버스 그랜드 호텔')).toBeInTheDocument();
    });

    await userEvent.click(screen.getByText('놀유니버스 그랜드 호텔'));

    expect(mockOnChange).toHaveBeenCalledWith(mockCompanies[0]);
  });

  it('검색 결과가 없을 때 안내 메시지를 표시한다', async () => {
    mockedApiClient.get.mockResolvedValue({
      data: {
        success: true,
        data: [],
      },
    } as any);

    render(<CompanyAutocomplete onChange={mockOnChange} />);
    const input = screen.getByRole('textbox');

    await userEvent.type(input, '없는업체');
    jest.advanceTimersByTime(300);

    await waitFor(() => {
      expect(screen.getByText('검색 결과가 없습니다.')).toBeInTheDocument();
    });
  });

  it('이전 요청이 취소된다', async () => {
    mockedApiClient.get.mockImplementation(() => new Promise(() => {})); // 무한 대기

    render(<CompanyAutocomplete onChange={mockOnChange} />);
    const input = screen.getByRole('textbox');

    await userEvent.type(input, '놀유니버스');
    jest.advanceTimersByTime(300);

    await userEvent.type(input, '포레스트');
    jest.advanceTimersByTime(300);

    await waitFor(() => {
      // 두 번째 요청만 호출되어야 함
      expect(mockedApiClient.get).toHaveBeenCalledTimes(2);
    });
  });
});
