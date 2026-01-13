package com.nol.advertisement.common.constants;

/**
 * 에러 코드 상수 정의
 * 
 * <p>애플리케이션 전역에서 사용하는 에러 코드를 중앙 관리합니다.
 * 에러 코드는 대문자와 언더스코어를 사용하여 명명합니다.</p>
 */
public class ErrorCodes {
    
    // 공통 에러 코드
    public static final String VALIDATION_ERROR = "VALIDATION_ERROR";
    public static final String INTERNAL_SERVER_ERROR = "INTERNAL_SERVER_ERROR";
    
    // 계약 관련 에러 코드
    public static final String CONTRACT_NOT_FOUND = "CONTRACT_NOT_FOUND";
    public static final String INVALID_START_DATE = "INVALID_START_DATE";
    public static final String INVALID_END_DATE = "INVALID_END_DATE";
    
    // 업체 관련 에러 코드
    public static final String COMPANY_NOT_FOUND = "COMPANY_NOT_FOUND";
    
    // 상품 관련 에러 코드
    public static final String PRODUCT_NOT_FOUND = "PRODUCT_NOT_FOUND";
    
    private ErrorCodes() {
        // 인스턴스화 방지
    }
}
