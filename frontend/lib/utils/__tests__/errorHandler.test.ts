import { parseApiError, getUserFriendlyMessage, ApiError } from '../errorHandler';

describe('errorHandler', () => {
  describe('parseApiError', () => {
    it('Backend 에러 형식을 정상적으로 파싱한다', () => {
      const error = {
        code: 'COMPANY_NOT_FOUND',
        message: '업체를 찾을 수 없습니다.',
        details: { companyId: '10001' },
      };
      const result = parseApiError(error);
      expect(result.code).toBe('COMPANY_NOT_FOUND');
      expect(result.message).toBe('업체를 찾을 수 없습니다.');
      expect(result.details).toEqual({ companyId: '10001' });
    });

    it('Axios 에러 응답을 정상적으로 파싱한다', () => {
      const error = {
        response: {
          status: 404,
          data: {
            success: false,
            error: {
              code: 'CONTRACT_NOT_FOUND',
              message: '계약을 찾을 수 없습니다.',
            },
          },
        },
      };
      const result = parseApiError(error);
      expect(result.code).toBe('CONTRACT_NOT_FOUND');
      expect(result.message).toBe('계약을 찾을 수 없습니다.');
    });

    it('HTTP 상태 코드별 메시지를 반환한다', () => {
      const error = {
        response: {
          status: 400,
          data: {},
        },
      };
      const result = parseApiError(error);
      expect(result.code).toBe('HTTP_400');
      expect(result.message).toBe('잘못된 요청입니다.');
    });

    it('네트워크 오류를 정상적으로 처리한다', () => {
      const error = {
        request: {},
      };
      const result = parseApiError(error);
      expect(result.code).toBe('NETWORK_ERROR');
      expect(result.message).toBe('네트워크 연결을 확인해주세요.');
    });

    it('알 수 없는 오류를 정상적으로 처리한다', () => {
      const error = {
        message: '알 수 없는 오류',
      };
      const result = parseApiError(error);
      expect(result.code).toBe('UNKNOWN_ERROR');
      expect(result.message).toBe('알 수 없는 오류');
    });

    it('에러 객체가 없을 때 기본 메시지를 반환한다', () => {
      const result = parseApiError({});
      expect(result.code).toBe('UNKNOWN_ERROR');
      expect(result.message).toBe('알 수 없는 오류가 발생했습니다.');
    });
  });

  describe('getUserFriendlyMessage', () => {
    it('알려진 에러 코드에 대한 친화적인 메시지를 반환한다', () => {
      const error: ApiError = {
        code: 'COMPANY_NOT_FOUND',
        message: 'Company not found',
      };
      expect(getUserFriendlyMessage(error)).toBe('업체를 찾을 수 없습니다.');
    });

    it('알려지지 않은 에러 코드는 원본 메시지를 반환한다', () => {
      const error: ApiError = {
        code: 'UNKNOWN_CODE',
        message: '알 수 없는 에러',
      };
      expect(getUserFriendlyMessage(error)).toBe('알 수 없는 에러');
    });

    it('모든 에러 코드에 대한 메시지를 반환한다', () => {
      const errorCodes = [
        'COMPANY_NOT_FOUND',
        'PRODUCT_NOT_FOUND',
        'CONTRACT_NOT_FOUND',
        'INVALID_START_DATE',
        'INVALID_END_DATE',
        'VALIDATION_ERROR',
        'NETWORK_ERROR',
        'API_ERROR',
        'UNKNOWN_ERROR',
      ];

      errorCodes.forEach((code) => {
        const error: ApiError = { code, message: 'Test' };
        const message = getUserFriendlyMessage(error);
        expect(message).toBeTruthy();
        expect(typeof message).toBe('string');
      });
    });
  });
});
