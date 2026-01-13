'use client';

import { forwardRef, InputHTMLAttributes } from 'react';
import { formControlStyles } from '@/lib/styles/bootstrapStyles';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  size?: 'sm' | 'md' | 'lg';
  isValid?: boolean; // Bootstrap의 is-valid 스타일
  isInvalid?: boolean; // Bootstrap의 is-invalid 스타일
  error?: boolean; // error prop은 isInvalid의 별칭
  readonly?: boolean;
}

/**
 * 부트스트랩 스타일을 참고한 Input 컴포넌트 (form-control)
 * 
 * @example
 * <Input type="text" placeholder="이름을 입력하세요" />
 * <Input type="text" size="sm" isInvalid={!!errors.name} />
 * <Input type="text" isValid={isValid} />
 */
const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ 
    size = 'md', 
    isValid, 
    isInvalid, 
    error,
    disabled,
    readonly,
    className = '', 
    ...props 
  }, ref) => {
    const baseClasses = formControlStyles.base;
    const sizeClasses = size === 'sm' 
      ? formControlStyles.sm 
      : size === 'lg' 
      ? formControlStyles.lg 
      : '';
    
    const stateClasses = 
      isValid 
        ? formControlStyles.valid
        : (isInvalid || error)
        ? formControlStyles.invalid
        : '';
    
    const disabledClasses = disabled ? formControlStyles.disabled : '';
    const readonlyClasses = readonly ? formControlStyles.readonly : '';

    return (
      <input
        ref={ref}
        className={`${baseClasses} ${sizeClasses} ${stateClasses} ${disabledClasses} ${readonlyClasses} text-gray-900 ${className}`}
        disabled={disabled}
        readOnly={readonly}
        aria-invalid={isInvalid || error}
        aria-describedby={props['aria-describedby']}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';

export default Input;
