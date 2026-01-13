/**
 * 폼 검증 유틸리티 함수
 */
import { CONTRACT_CONSTANTS } from '../constants';

/**
 * 날짜 범위 검증
 * 
 * 계약 시작일과 종료일의 유효성을 검증합니다:
 * - 시작일은 오늘 이후여야 합니다
 * - 종료일은 시작일로부터 최소 {@link CONTRACT_CONSTANTS.MIN_PERIOD_DAYS}일 이후여야 합니다
 * 
 * @param startDate 계약 시작일 (YYYY-MM-DD 형식)
 * @param endDate 계약 종료일 (YYYY-MM-DD 형식)
 * @returns 검증 결과 및 에러 메시지
 */
export function validateDateRange(startDate: string, endDate: string): {
  isValid: boolean;
  message?: string;
} {
  if (!startDate || !endDate) {
    return {
      isValid: false,
      message: '계약 시작일과 종료일을 모두 선택해주세요',
    };
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // 시작일이 오늘 이후인지 확인
  if (start < today) {
    return {
      isValid: false,
      message: '계약 시작일은 오늘 이후여야 합니다',
    };
  }

  // 종료일이 시작일 + 최소 기간 이후인지 확인
  const minEndDate = new Date(start);
  minEndDate.setDate(minEndDate.getDate() + CONTRACT_CONSTANTS.MIN_PERIOD_DAYS);

  if (end < minEndDate) {
    return {
      isValid: false,
      message: `계약 종료일은 계약 시작일로부터 최소 ${CONTRACT_CONSTANTS.MIN_PERIOD_DAYS}일 이후여야 합니다`,
    };
  }

  return { isValid: true };
}

/**
 * 금액 검증
 */
export function validateAmount(amount: string | number): {
  isValid: boolean;
  message?: string;
} {
  const num = typeof amount === 'string' ? Number(amount) : amount;

  if (isNaN(num)) {
    return {
      isValid: false,
      message: '계약 금액은 숫자여야 합니다',
    };
  }

  if (num <= 0) {
    return {
      isValid: false,
      message: '계약 금액은 0보다 큰 숫자여야 합니다',
    };
  }

  return { isValid: true };
}
