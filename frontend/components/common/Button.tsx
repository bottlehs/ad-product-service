'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';
import { buttonVariants, buttonSizes } from '@/lib/styles/bootstrapStyles';

type ButtonVariant = 
  | 'primary' 
  | 'secondary' 
  | 'success' 
  | 'danger' 
  | 'warning' 
  | 'info' 
  | 'light' 
  | 'dark'
  | 'outline-primary'
  | 'outline-secondary'
  | 'outline-danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  block?: boolean; // Bootstrap의 btn-block 스타일
  children: ReactNode;
}

/**
 * 부트스트랩 스타일을 참고한 Button 컴포넌트
 * 
 * @example
 * <Button variant="primary" size="md">버튼</Button>
 * <Button variant="outline-primary" block>전체 너비 버튼</Button>
 * <Button variant="danger" loading>삭제 중...</Button>
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  block = false,
  disabled,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
  const variantClasses = buttonVariants[variant] || buttonVariants.primary;
  const sizeClasses = buttonSizes[size] || buttonSizes.md;
  const blockClasses = block ? 'w-full' : '';
  const isDisabled = disabled || loading;

  return (
    <button
      type={props.type || 'button'}
      className={`${baseClasses} ${variantClasses} ${sizeClasses} ${blockClasses} ${className}`}
      disabled={isDisabled}
      aria-busy={loading}
      aria-label={props['aria-label'] || (loading ? '처리 중' : undefined)}
      {...props}
    >
      {loading ? (
        <span className="flex items-center justify-center">
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          처리 중...
        </span>
      ) : (
        children
      )}
    </button>
  );
}
