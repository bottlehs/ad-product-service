import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Input from '../Input';

describe('Input', () => {
  it('기본 렌더링이 정상적으로 동작한다', () => {
    render(<Input type="text" placeholder="입력하세요" />);
    const input = screen.getByPlaceholderText('입력하세요');
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('type', 'text');
  });

  it('size prop이 정상적으로 적용된다', () => {
    const { rerender } = render(<Input size="sm" placeholder="Small" />);
    expect(screen.getByPlaceholderText('Small')).toHaveClass('px-2', 'py-1', 'text-sm');

    rerender(<Input size="lg" placeholder="Large" />);
    expect(screen.getByPlaceholderText('Large')).toHaveClass('px-6', 'py-3', 'text-lg');
  });

  it('isInvalid prop이 적용되면 에러 스타일이 적용된다', () => {
    render(<Input isInvalid placeholder="에러" />);
    const input = screen.getByPlaceholderText('에러');
    expect(input).toHaveClass('border-red-500');
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });

  it('error prop이 적용되면 에러 스타일이 적용된다', () => {
    render(<Input error placeholder="에러" />);
    const input = screen.getByPlaceholderText('에러');
    expect(input).toHaveClass('border-red-500');
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });

  it('isValid prop이 적용되면 유효 스타일이 적용된다', () => {
    render(<Input isValid placeholder="유효" />);
    expect(screen.getByPlaceholderText('유효')).toHaveClass('border-green-500');
  });

  it('disabled 상태일 때 입력이 비활성화된다', () => {
    render(<Input disabled placeholder="비활성화" />);
    const input = screen.getByPlaceholderText('비활성화');
    expect(input).toBeDisabled();
    expect(input).toHaveClass('bg-gray-50', 'cursor-not-allowed');
  });

  it('readonly 상태일 때 읽기 전용이 된다', () => {
    render(<Input readonly placeholder="읽기 전용" />);
    const input = screen.getByPlaceholderText('읽기 전용');
    expect(input).toHaveAttribute('readOnly');
  });

  it('onChange 이벤트가 정상적으로 동작한다', async () => {
    const handleChange = jest.fn();
    render(<Input onChange={handleChange} placeholder="입력" />);
    
    const input = screen.getByPlaceholderText('입력');
    await userEvent.type(input, '테스트');
    
    expect(handleChange).toHaveBeenCalled();
    expect(input).toHaveValue('테스트');
  });

  it('ref가 정상적으로 전달된다', () => {
    const ref = { current: null };
    render(<Input ref={ref} placeholder="ref 테스트" />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });
});
