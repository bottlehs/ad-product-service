'use client';

import { ReactNode } from 'react';
import Label from './Label';
import { formGroupStyles, formTextStyles } from '@/lib/styles/bootstrapStyles';

interface FormFieldProps {
  label?: string;
  htmlFor?: string;
  required?: boolean;
  error?: string;
  helperText?: string;
  validText?: string; // Bootstrap의 valid-feedback
  children: ReactNode;
  className?: string;
}

/**
 * 부트스트랩 스타일을 참고한 FormField 컴포넌트 (form-group)
 * Label + Input + ErrorMessage + HelperText를 통합한 컴포넌트
 * 
 * @example
 * <FormField label="이름" required error={errors.name?.message}>
 *   <Input type="text" {...register('name')} />
 * </FormField>
 */
export default function FormField({
  label,
  htmlFor,
  required,
  error,
  helperText,
  validText,
  children,
  className = '',
}: FormFieldProps) {
  return (
    <div className={`${formGroupStyles.base} ${className}`}>
      {label && (
        <Label htmlFor={htmlFor} required={required}>
          {label}
        </Label>
      )}
      {children}
      {error && (
        <div className={formTextStyles.invalid} role="alert" id={htmlFor ? `${htmlFor}-error` : undefined}>
          {error}
        </div>
      )}
      {validText && !error && (
        <div className={formTextStyles.valid} id={htmlFor ? `${htmlFor}-valid` : undefined}>
          {validText}
        </div>
      )}
      {helperText && !error && !validText && (
        <div className={`${formTextStyles.base} ${formTextStyles.muted}`} id={htmlFor ? `${htmlFor}-help` : undefined}>
          {helperText}
        </div>
      )}
    </div>
  );
}
