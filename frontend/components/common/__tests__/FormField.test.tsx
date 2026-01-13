import { render, screen } from '@testing-library/react';
import FormField from '../FormField';
import Input from '../Input';

describe('FormField', () => {
  it('기본 렌더링이 정상적으로 동작한다', () => {
    render(
      <FormField label="이름">
        <Input type="text" placeholder="이름을 입력하세요" />
      </FormField>
    );
    expect(screen.getByText('이름')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('이름을 입력하세요')).toBeInTheDocument();
  });

  it('label이 없으면 레이블이 표시되지 않는다', () => {
    render(
      <FormField>
        <Input type="text" placeholder="입력" />
      </FormField>
    );
    expect(screen.queryByText('이름')).not.toBeInTheDocument();
  });

  it('required prop이 적용되면 필수 표시가 나타난다', () => {
    render(
      <FormField label="이름" required>
        <Input type="text" />
      </FormField>
    );
    const label = screen.getByText('이름');
    expect(label).toHaveTextContent('이름*');
  });

  it('error prop이 적용되면 에러 메시지가 표시된다', () => {
    render(
      <FormField label="이름" error="이름을 입력해주세요">
        <Input type="text" />
      </FormField>
    );
    expect(screen.getByText('이름을 입력해주세요')).toBeInTheDocument();
    expect(screen.getByText('이름을 입력해주세요')).toHaveAttribute('role', 'alert');
  });

  it('helperText가 표시된다', () => {
    render(
      <FormField label="이름" helperText="도움말 텍스트">
        <Input type="text" />
      </FormField>
    );
    expect(screen.getByText('도움말 텍스트')).toBeInTheDocument();
  });

  it('validText가 표시된다', () => {
    render(
      <FormField label="이름" validText="사용 가능한 이름입니다">
        <Input type="text" />
      </FormField>
    );
    expect(screen.getByText('사용 가능한 이름입니다')).toBeInTheDocument();
  });

  it('에러가 있으면 helperText와 validText가 표시되지 않는다', () => {
    render(
      <FormField label="이름" error="에러" helperText="도움말" validText="유효">
        <Input type="text" />
      </FormField>
    );
    expect(screen.getByText('에러')).toBeInTheDocument();
    expect(screen.queryByText('도움말')).not.toBeInTheDocument();
    expect(screen.queryByText('유효')).not.toBeInTheDocument();
  });

  it('htmlFor prop이 적용되면 레이블과 연결된다', () => {
    render(
      <FormField label="이름" htmlFor="name-input">
        <Input id="name-input" type="text" />
      </FormField>
    );
    const label = screen.getByText('이름');
    expect(label).toHaveAttribute('for', 'name-input');
  });
});
