// API 응답 타입
export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string>;
  };
}

// 상품 타입
export interface Product {
  id: number;
  name: string;
  description: string;
}

// 업체 타입
export interface Company {
  id: number;
  name: string;
  type: string;
}

// 계약 상태
export enum ContractStatus {
  BEFORE_START = 'BEFORE_START',
  IN_PROGRESS = 'IN_PROGRESS',
  CANCELLED = 'CANCELLED',
  ENDED = 'ENDED',
}

export const ContractStatusDisplay: Record<ContractStatus, string> = {
  [ContractStatus.BEFORE_START]: '집행전',
  [ContractStatus.IN_PROGRESS]: '진행중',
  [ContractStatus.CANCELLED]: '광고취소',
  [ContractStatus.ENDED]: '광고종료',
};

// 계약 타입
export interface Contract {
  id: number;
  companyId: number;
  companyName: string;
  productId: number;
  productName: string;
  startDate: string;
  endDate: string;
  amount: number;
  status: ContractStatus;
  statusDisplay: string;
  createdAt: string;
}

// 계약 생성 요청
export interface ContractCreateRequest {
  companyId: number;
  productId: number;
  startDate: string;
  endDate: string;
  amount: number;
}

// 계약 목록 요청
export interface ContractListRequest {
  companyId?: number;
  statuses?: ContractStatus[];
  startDate?: string;
  endDate?: string;
  page?: number;
  size?: number;
}

// 계약 목록 응답
export interface ContractListResponse {
  content: Contract[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

