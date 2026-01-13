/**
 * 공통 폼 스타일 유틸리티
 */

export const inputStyles = {
  base: 'w-full px-4 py-2 border rounded-lg transition-colors focus:outline-none focus:ring-2',
  normal: 'border-gray-300 focus:border-blue-500 focus:ring-blue-500',
  error: 'border-red-500 focus:border-red-500 focus:ring-red-500',
  disabled: 'bg-gray-50 text-gray-500 cursor-not-allowed',
};

export const labelStyles = {
  base: 'block text-sm font-medium text-gray-700 mb-2',
  required: 'text-red-500',
};

export const buttonStyles = {
  base: 'px-6 py-3 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
  primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
  secondary: 'bg-gray-300 text-gray-700 hover:bg-gray-400 focus:ring-gray-500',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
  size: {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3',
    lg: 'px-8 py-4 text-lg',
  },
};

export const errorMessageStyles = {
  base: 'mt-1 text-sm text-red-500',
};

export const helperTextStyles = {
  base: 'mt-1 text-sm text-gray-500',
};
