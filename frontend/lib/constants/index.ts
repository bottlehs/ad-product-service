/**
 * 애플리케이션 전역 상수 정의
 */

/**
 * 계약 관련 상수
 */
export const CONTRACT_CONSTANTS = {
  /** 계약 최소 기간 (일) */
  MIN_PERIOD_DAYS: 28,
  /** 페이지당 항목 수 */
  PAGE_SIZE: 5,
  /** 계약 금액 최소값 (원) */
  MIN_AMOUNT: 10000,
  /** 계약 금액 최대값 (원) */
  MAX_AMOUNT: 1000000,
} as const;

/**
 * API 관련 상수
 */
export const API_CONSTANTS = {
  /** Debounce 지연 시간 (밀리초) */
  DEBOUNCE_MS: 300,
  /** 최소 검색 키워드 길이 */
  MIN_SEARCH_KEYWORD_LENGTH: 2,
  /** API 타임아웃 (밀리초) */
  TIMEOUT_MS: 10000,
} as const;

/**
 * 에러 메시지
 */
export const ERROR_MESSAGES = {
  COMPANY_NOT_FOUND: '업체를 찾을 수 없습니다.',
  PRODUCT_NOT_FOUND: '상품을 찾을 수 없습니다.',
  CONTRACT_NOT_FOUND: '계약을 찾을 수 없습니다.',
  INVALID_START_DATE: '계약 시작일은 오늘 이후여야 합니다.',
  INVALID_END_DATE: '계약 종료일은 계약 시작일로부터 최소 28일 이후여야 합니다.',
  NETWORK_ERROR: '네트워크 오류가 발생했습니다.',
  SERVER_ERROR: '서버 오류가 발생했습니다.',
  UNKNOWN_ERROR: '알 수 없는 오류가 발생했습니다.',
} as const;
