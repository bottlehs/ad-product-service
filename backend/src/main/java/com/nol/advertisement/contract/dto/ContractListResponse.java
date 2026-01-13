package com.nol.advertisement.contract.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ContractListResponse {
    private List<ContractResponse> content;
    private int page;
    private int size;
    private long totalElements;
    private int totalPages;
}

