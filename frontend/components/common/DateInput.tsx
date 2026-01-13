'use client';

import { forwardRef, InputHTMLAttributes } from 'react';
import Input from './Input';
import { formatDate } from '@/lib/utils/format';

interface DateInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'min' | 'max'> {
  error?: boolean;
  minDate?: Date | string;
  maxDate?: Date | string;
}

/**
 * 공통 DateInput 컴포넌트
 */
const DateInput = forwardRef<HTMLInputElement, DateInputProps>(
  ({ error, minDate, maxDate, className = '', ...props }, ref) => {
    const min = minDate
      ? typeof minDate === 'string'
        ? minDate
        : formatDate(minDate)
      : undefined;
    
    const max = maxDate
      ? typeof maxDate === 'string'
        ? maxDate
        : formatDate(maxDate)
      : undefined;

    return (
      <Input
        ref={ref}
        type="date"
        error={error}
        min={min}
        max={max}
        className={className}
        {...props}
      />
    );
  }
);

DateInput.displayName = 'DateInput';

export default DateInput;
