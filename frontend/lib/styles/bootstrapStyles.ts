/**
 * 부트스트랩 스타일을 참고한 공통 스타일 시스템
 */

// Button Variants (Bootstrap 5 스타일)
export const buttonVariants = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 focus:ring-blue-500',
  secondary: 'bg-gray-600 text-white hover:bg-gray-700 active:bg-gray-800 focus:ring-gray-500',
  success: 'bg-green-600 text-white hover:bg-green-700 active:bg-green-800 focus:ring-green-500',
  danger: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 focus:ring-red-500',
  warning: 'bg-yellow-500 text-white hover:bg-yellow-600 active:bg-yellow-700 focus:ring-yellow-500',
  info: 'bg-cyan-500 text-white hover:bg-cyan-600 active:bg-cyan-700 focus:ring-cyan-500',
  light: 'bg-gray-100 text-gray-900 hover:bg-gray-200 active:bg-gray-300 focus:ring-gray-400',
  dark: 'bg-gray-800 text-white hover:bg-gray-900 active:bg-black focus:ring-gray-600',
  // Outline variants
  'outline-primary': 'border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white focus:ring-blue-500',
  'outline-secondary': 'border-2 border-gray-600 text-gray-600 hover:bg-gray-600 hover:text-white focus:ring-gray-500',
  'outline-danger': 'border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white focus:ring-red-500',
};

// Button Sizes (Bootstrap 스타일)
export const buttonSizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-5 py-2.5 text-lg',
};

// Form Control Styles (Bootstrap 스타일)
export const formControlStyles = {
  base: 'block w-full px-3 py-2 text-base font-normal text-gray-700 bg-white bg-clip-padding border border-gray-300 rounded transition ease-in-out focus:text-gray-700 focus:bg-white focus:border-blue-600 focus:outline-none',
  sm: 'px-2.5 py-1.5 text-sm',
  lg: 'px-4 py-3 text-lg',
  // States
  valid: 'border-green-500 focus:border-green-500 focus:ring-green-500',
  invalid: 'border-red-500 focus:border-red-500 focus:ring-red-500',
  disabled: 'bg-gray-100 text-gray-500 cursor-not-allowed opacity-75',
  readonly: 'bg-gray-50',
};

// Form Label Styles
export const formLabelStyles = {
  base: 'inline-block mb-2 text-sm font-medium text-gray-700',
  required: 'after:content-["*"] after:ml-0.5 after:text-red-500',
};

// Form Text Styles (Helper text)
export const formTextStyles = {
  base: 'mt-1 text-sm',
  muted: 'text-gray-500',
  valid: 'text-green-600',
  invalid: 'text-red-600',
};

// Alert Styles (Bootstrap 스타일)
export const alertStyles = {
  base: 'px-4 py-3 mb-4 border rounded relative',
  primary: 'bg-blue-50 border-blue-200 text-blue-800',
  secondary: 'bg-gray-50 border-gray-200 text-gray-800',
  success: 'bg-green-50 border-green-200 text-green-800',
  danger: 'bg-red-50 border-red-200 text-red-800',
  warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
  info: 'bg-cyan-50 border-cyan-200 text-cyan-800',
  light: 'bg-gray-50 border-gray-200 text-gray-800',
  dark: 'bg-gray-800 border-gray-700 text-white',
};

// Form Group Styles
export const formGroupStyles = {
  base: 'mb-4',
};

// Input Group Styles
export const inputGroupStyles = {
  base: 'relative flex flex-wrap items-stretch w-full',
  prepend: 'flex items-center px-3 border border-r-0 rounded-l bg-gray-200 border-gray-300 text-gray-700',
  append: 'flex items-center px-3 border border-l-0 rounded-r bg-gray-200 border-gray-300 text-gray-700',
};

// Spacing Utilities (Bootstrap 스타일)
export const spacing = {
  mb: {
    0: 'mb-0',
    1: 'mb-1',
    2: 'mb-2',
    3: 'mb-3',
    4: 'mb-4',
    5: 'mb-5',
  },
  mt: {
    0: 'mt-0',
    1: 'mt-1',
    2: 'mt-2',
    3: 'mt-3',
    4: 'mt-4',
    5: 'mt-5',
  },
};
