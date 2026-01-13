import axios, { AxiosError } from 'axios';
import { parseApiError, ApiError } from './utils/errorHandler';
import { API_CONSTANTS } from './constants';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: API_CONSTANTS.TIMEOUT_MS,
});

// 요청 인터셉터 (필요시 인증 토큰 추가 등)
apiClient.interceptors.request.use(
  (config) => {
    // 요청 전 처리 로직 (예: 토큰 추가)
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 응답 인터셉터 - 에러 처리
apiClient.interceptors.response.use(
  (response) => {
    // 성공 응답 처리
    return response;
  },
  (error: AxiosError) => {
    // 에러를 일관된 형식으로 변환
    const apiError = parseApiError(error);
    return Promise.reject(apiError);
  }
);

export default apiClient;
export type { ApiError };

