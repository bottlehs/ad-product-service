package com.nol.advertisement.contract.dto;

import com.nol.advertisement.common.constants.ContractConstants;
import com.nol.advertisement.contract.entity.Contract;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

/**
 * 계약 목록 조회 요청 DTO
 * 
 * <p>계약 목록 조회 시 사용하는 필터 조건을 담는 DTO입니다.</p>
 */
@Getter
@Builder
@AllArgsConstructor
public class ContractListRequest {
    private Long companyId;
    private List<Contract.ContractStatus> statuses;
    private LocalDate startDate;
    private LocalDate endDate;
    private int page;
    private int size;

    /**
     * 기본 생성자 (기본값 설정)
     * 
     * <p>페이지 번호와 페이지 크기를 기본값으로 설정합니다.</p>
     */
    public ContractListRequest() {
        this.page = ContractConstants.DEFAULT_PAGE_NUMBER;
        this.size = ContractConstants.DEFAULT_PAGE_SIZE;
    }
}

