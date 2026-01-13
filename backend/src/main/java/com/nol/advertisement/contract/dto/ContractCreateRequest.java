package com.nol.advertisement.contract.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ContractCreateRequest {
    @NotNull(message = "업체 ID는 필수입니다.")
    private Long companyId;

    @NotNull(message = "상품 ID는 필수입니다.")
    private Long productId;

    @NotNull(message = "계약 시작일은 필수입니다.")
    private LocalDate startDate;

    @NotNull(message = "계약 종료일은 필수입니다.")
    private LocalDate endDate;

    @NotNull(message = "계약 금액은 필수입니다.")
    @Positive(message = "계약 금액은 0보다 커야 합니다.")
    private BigDecimal amount;
}

