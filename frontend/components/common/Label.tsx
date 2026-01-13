'use client';

import { LabelHTMLAttributes, ReactNode } from 'react';
import { formLabelStyles } from '@/lib/styles/bootstrapStyles';

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  children: ReactNode;
}

/**
 * 부트스트랩 스타일을 참고한 Label 컴포넌트 (form-label)
 * 
 * @example
 * <Label htmlFor="name" required>이름</Label>
 */
export default function Label({ 
  htmlFor, 
  required, 
  children, 
  className = '' 
}: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={`${formLabelStyles.base} ${required ? formLabelStyles.required : ''} ${className}`}
    >
      {children}
    </label>
  );
}
