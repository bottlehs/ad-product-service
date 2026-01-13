package com.nol.advertisement.contract.dto;

import com.nol.advertisement.contract.entity.Contract;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ContractResponse {
    private Long id;
    private Long companyId;
    private String companyName;
    private Long productId;
    private String productName;
    private LocalDate startDate;
    private LocalDate endDate;
    private BigDecimal amount;
    private String status;
    private String statusDisplay;
    private LocalDateTime createdAt;

    public static ContractResponse from(Contract contract) {
        return ContractResponse.builder()
                .id(contract.getId())
                .companyId(contract.getCompany().getId())
                .companyName(contract.getCompany().getName())
                .productId(contract.getProduct().getId())
                .productName(contract.getProduct().getName())
                .startDate(contract.getStartDate())
                .endDate(contract.getEndDate())
                .amount(contract.getAmount())
                .status(contract.getStatus().name())
                .statusDisplay(getStatusDisplay(contract.getStatus()))
                .createdAt(contract.getCreatedAt())
                .build();
    }

    private static String getStatusDisplay(Contract.ContractStatus status) {
        return switch (status) {
            case BEFORE_START -> "집행전";
            case IN_PROGRESS -> "진행중";
            case CANCELLED -> "광고취소";
            case ENDED -> "광고종료";
        };
    }

}

