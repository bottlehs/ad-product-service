package com.nol.advertisement.common.constants;

/**
 * 계약 관련 상수 정의
 * 
 * <p>계약 도메인에서 사용하는 상수값들을 중앙 관리합니다.</p>
 */
public class ContractConstants {
    
    /**
     * 계약 최소 기간 (일)
     * 계약 종료일은 계약 시작일로부터 최소 이 기간 이후여야 합니다.
     */
    public static final int MIN_CONTRACT_PERIOD_DAYS = 28;
    
    /**
     * 기본 페이지 크기
     */
    public static final int DEFAULT_PAGE_SIZE = 5;
    
    /**
     * 기본 페이지 번호
     */
    public static final int DEFAULT_PAGE_NUMBER = 0;
    
    private ContractConstants() {
        // 인스턴스화 방지
    }
}
