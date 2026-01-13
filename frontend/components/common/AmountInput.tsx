'use client';

import { forwardRef, InputHTMLAttributes, useState, useEffect } from 'react';
import { formControlStyles } from '@/lib/styles/bootstrapStyles';

interface AmountInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange'> {
  size?: 'sm' | 'md' | 'lg';
  isValid?: boolean;
  isInvalid?: boolean;
  error?: boolean;
  value?: string;
  onChange?: (value: string) => void;
}

/**
 * 계약 금액 입력 컴포넌트 (자동 콤마 표시)
 * 
 * 입력 시 자동으로 콤마를 추가하고, 숫자만 입력 가능합니다.
 * 
 * @example
 * <AmountInput value={amount} onChange={setAmount} />
 */
const AmountInput = forwardRef<HTMLInputElement, AmountInputProps>(
  ({ 
    size = 'md', 
    isValid, 
    isInvalid, 
    error,
    disabled,
    readonly,
    className = '',
    value = '',
    onChange,
    ...props 
  }, ref) => {
    const [displayValue, setDisplayValue] = useState('');

    // value가 변경될 때 displayValue 업데이트
    useEffect(() => {
      if (value === '') {
        setDisplayValue('');
      } else {
        // 콤마 제거 후 숫자로 변환하여 다시 포맷팅
        const num = Number(value.replace(/,/g, ''));
        if (!isNaN(num) && num > 0) {
          setDisplayValue(num.toLocaleString('ko-KR'));
        } else {
          setDisplayValue(value);
        }
      }
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const inputValue = e.target.value;
      
      // 콤마 제거
      const numValue = inputValue.replace(/,/g, '');
      
      // 숫자만 허용
      if (numValue === '' || /^\d+$/.test(numValue)) {
        const num = numValue === '' ? 0 : Number(numValue);
        // 콤마가 포함된 문자열로 변환
        const formattedValue = num === 0 ? '' : num.toLocaleString('ko-KR');
        setDisplayValue(formattedValue);
        
        // onChange 콜백에는 숫자만 전달 (콤마 제거)
        onChange?.(numValue);
      }
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      // blur 시 최종 포맷팅
      const numValue = displayValue.replace(/,/g, '');
      if (numValue && !isNaN(Number(numValue))) {
        const num = Number(numValue);
        const formattedValue = num.toLocaleString('ko-KR');
        setDisplayValue(formattedValue);
      }
      
      props.onBlur?.(e);
    };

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
        type="text"
        inputMode="numeric"
        value={displayValue}
        onChange={handleChange}
        onBlur={handleBlur}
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

AmountInput.displayName = 'AmountInput';

export default AmountInput;
