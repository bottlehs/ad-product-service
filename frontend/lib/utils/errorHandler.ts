/**
 * API 에러 처리 유틸리티
 */

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string>;
}

/**
 * Axios 에러를 ApiError로 변환
 */
export function parseApiError(error: any): ApiError {
  // Backend에서 반환한 에러 형식
  if (error?.code && error?.message) {
    return {
      code: error.code,
      message: error.message,
      details: error.details,
    };
  }

  // Axios 에러
  if (error?.response) {
    const response = error.response;
    
    // Backend 에러 응답 형식
    if (response.data?.error) {
      return {
        code: response.data.error.code || 'API_ERROR',
        message: response.data.error.message || '서버 오류가 발생했습니다.',
        details: response.data.error.details,
      };
    }

    // HTTP 상태 코드별 메시지
    const statusMessages: Record<number, string> = {
      400: '잘못된 요청입니다.',
      401: '인증이 필요합니다.',
      403: '접근 권한이 없습니다.',
      404: '요청한 리소스를 찾을 수 없습니다.',
      500: '서버 내부 오류가 발생했습니다.',
      502: '서버에 연결할 수 없습니다.',
      503: '서비스를 일시적으로 사용할 수 없습니다.',
    };

    return {
      code: `HTTP_${response.status}`,
      message: statusMessages[response.status] || `서버 오류가 발생했습니다. (${response.status})`,
    };
  }

  // 네트워크 오류
  if (error?.request) {
    return {
      code: 'NETWORK_ERROR',
      message: '네트워크 연결을 확인해주세요.',
    };
  }

  // 기타 오류
  return {
    code: 'UNKNOWN_ERROR',
    message: error?.message || '알 수 없는 오류가 발생했습니다.',
  };
}

/**
 * 사용자 친화적인 에러 메시지 반환
 */
export function getUserFriendlyMessage(error: ApiError): string {
  const errorMessages: Record<string, string> = {
    COMPANY_NOT_FOUND: '업체를 찾을 수 없습니다.',
    PRODUCT_NOT_FOUND: '상품을 찾을 수 없습니다.',
    CONTRACT_NOT_FOUND: '계약을 찾을 수 없습니다.',
    INVALID_START_DATE: '계약 시작일은 오늘 이후여야 합니다.',
    INVALID_END_DATE: '계약 종료일은 계약 시작일로부터 최소 28일 이후여야 합니다.',
    VALIDATION_ERROR: '입력값을 확인해주세요.',
    NETWORK_ERROR: '네트워크 연결을 확인해주세요.',
    API_ERROR: '서버 오류가 발생했습니다.',
    UNKNOWN_ERROR: '알 수 없는 오류가 발생했습니다.',
  };

  return errorMessages[error.code] || error.message;
}
