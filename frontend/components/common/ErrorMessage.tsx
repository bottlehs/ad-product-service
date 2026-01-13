'use client';

import { ReactNode } from 'react';
import { alertStyles } from '@/lib/styles/bootstrapStyles';

type AlertVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark';

interface AlertProps {
  variant?: AlertVariant;
  message: string | ReactNode;
  onClose?: () => void;
  dismissible?: boolean; // Bootstrap의 alert-dismissible
  className?: string;
}

/**
 * 부트스트랩 스타일을 참고한 Alert 컴포넌트
 * 
 * @example
 * <Alert variant="danger" message="에러가 발생했습니다." dismissible onClose={handleClose} />
 * <Alert variant="success" message="성공적으로 저장되었습니다." />
 */
export default function Alert({ 
  variant = 'danger', 
  message, 
  onClose, 
  dismissible = false,
  className = '' 
}: AlertProps) {
  const baseClasses = alertStyles.base;
  const variantClasses = alertStyles[variant] || alertStyles.danger;
  const dismissibleClasses = dismissible ? 'pr-10' : '';

  return (
    <div
      className={`${baseClasses} ${variantClasses} ${dismissibleClasses} ${className}`}
      role="alert"
    >
      <div className="flex items-center">
        {variant === 'danger' && (
          <svg
            className="w-5 h-5 mr-2 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clipRule="evenodd"
            />
          </svg>
        )}
        {variant === 'success' && (
          <svg
            className="w-5 h-5 mr-2 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
        )}
        <span>{message}</span>
      </div>
      {(onClose || dismissible) && (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-0 right-0 p-3 focus:outline-none"
          aria-label="닫기"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}
    </div>
  );
}

// Backward compatibility: ErrorMessage는 Alert의 별칭
export { Alert as ErrorMessage };
