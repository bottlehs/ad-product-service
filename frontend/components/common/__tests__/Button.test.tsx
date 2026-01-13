import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Button from '../Button';

describe('Button', () => {
  it('기본 렌더링이 정상적으로 동작한다', () => {
    render(<Button>버튼</Button>);
    expect(screen.getByRole('button', { name: '버튼' })).toBeInTheDocument();
  });

  it('variant prop이 정상적으로 적용된다', () => {
    const { rerender } = render(<Button variant="primary">Primary</Button>);
    expect(screen.getByRole('button')).toHaveClass('bg-blue-600');

    rerender(<Button variant="danger">Danger</Button>);
    expect(screen.getByRole('button')).toHaveClass('bg-red-600');
  });

  it('size prop이 정상적으로 적용된다', () => {
    const { rerender } = render(<Button size="sm">Small</Button>);
    expect(screen.getByRole('button')).toHaveClass('px-2', 'py-1', 'text-sm');

    rerender(<Button size="lg">Large</Button>);
    expect(screen.getByRole('button')).toHaveClass('px-6', 'py-3', 'text-lg');
  });

  it('loading 상태일 때 스피너가 표시된다', () => {
    render(<Button loading>로딩 중</Button>);
    expect(screen.getByText('처리 중...')).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeDisabled();
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
  });

  it('disabled 상태일 때 버튼이 비활성화된다', () => {
    render(<Button disabled>비활성화</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('onClick 이벤트가 정상적으로 동작한다', async () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>클릭</Button>);
    
    await userEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('loading 상태일 때 onClick이 호출되지 않는다', async () => {
    const handleClick = jest.fn();
    render(<Button loading onClick={handleClick}>로딩 중</Button>);
    
    await userEvent.click(screen.getByRole('button'));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('block prop이 적용되면 전체 너비를 가진다', () => {
    render(<Button block>전체 너비</Button>);
    expect(screen.getByRole('button')).toHaveClass('w-full');
  });

  it('type prop이 정상적으로 적용된다', () => {
    render(<Button type="submit">제출</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });
});
