import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import StatusFilter from '../StatusFilter';
import { ContractStatus } from '@/types';

describe('StatusFilter', () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('기본 렌더링이 정상적으로 동작한다', () => {
    render(<StatusFilter selectedStatuses={[]} onChange={mockOnChange} />);
    expect(screen.getByLabelText('전체')).toBeInTheDocument();
    expect(screen.getByLabelText('집행전')).toBeInTheDocument();
    expect(screen.getByLabelText('진행중')).toBeInTheDocument();
    expect(screen.getByLabelText('광고취소')).toBeInTheDocument();
    expect(screen.getByLabelText('광고종료')).toBeInTheDocument();
  });

  it('전체 선택 시 모든 상태가 선택된다', async () => {
    render(<StatusFilter selectedStatuses={[]} onChange={mockOnChange} />);
    
    const allCheckbox = screen.getByLabelText('전체');
    await userEvent.click(allCheckbox);

    expect(mockOnChange).toHaveBeenCalledWith([
      ContractStatus.BEFORE_START,
      ContractStatus.IN_PROGRESS,
      ContractStatus.CANCELLED,
      ContractStatus.ENDED,
    ]);
  });

  it('전체 해제 시 모든 상태가 해제된다', async () => {
    const allStatuses = [
      ContractStatus.BEFORE_START,
      ContractStatus.IN_PROGRESS,
      ContractStatus.CANCELLED,
      ContractStatus.ENDED,
    ];

    render(<StatusFilter selectedStatuses={allStatuses} onChange={mockOnChange} />);
    
    const allCheckbox = screen.getByLabelText('전체');
    await userEvent.click(allCheckbox);

    expect(mockOnChange).toHaveBeenCalledWith([]);
  });

  it('개별 상태 선택 시 해당 상태가 추가된다', async () => {
    render(<StatusFilter selectedStatuses={[]} onChange={mockOnChange} />);
    
    const beforeStartCheckbox = screen.getByLabelText('집행전');
    await userEvent.click(beforeStartCheckbox);

    expect(mockOnChange).toHaveBeenCalledWith([ContractStatus.BEFORE_START]);
  });

  it('개별 상태 해제 시 해당 상태가 제거된다', async () => {
    const selectedStatuses = [
      ContractStatus.BEFORE_START,
      ContractStatus.IN_PROGRESS,
    ];

    render(<StatusFilter selectedStatuses={selectedStatuses} onChange={mockOnChange} />);
    
    const beforeStartCheckbox = screen.getByLabelText('집행전');
    await userEvent.click(beforeStartCheckbox);

    expect(mockOnChange).toHaveBeenCalledWith([ContractStatus.IN_PROGRESS]);
  });

  it('모든 상태가 선택되면 전체 체크박스가 체크된다', () => {
    const allStatuses = [
      ContractStatus.BEFORE_START,
      ContractStatus.IN_PROGRESS,
      ContractStatus.CANCELLED,
      ContractStatus.ENDED,
    ];

    render(<StatusFilter selectedStatuses={allStatuses} onChange={mockOnChange} />);
    
    const allCheckbox = screen.getByLabelText('전체') as HTMLInputElement;
    expect(allCheckbox.checked).toBe(true);
  });

  it('일부 상태만 선택되면 전체 체크박스가 체크되지 않는다', () => {
    const selectedStatuses = [
      ContractStatus.BEFORE_START,
      ContractStatus.IN_PROGRESS,
    ];

    render(<StatusFilter selectedStatuses={selectedStatuses} onChange={mockOnChange} />);
    
    const allCheckbox = screen.getByLabelText('전체') as HTMLInputElement;
    expect(allCheckbox.checked).toBe(false);
  });
});
