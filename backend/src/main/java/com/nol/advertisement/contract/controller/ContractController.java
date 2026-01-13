package com.nol.advertisement.contract.controller;

import com.nol.advertisement.common.response.ApiResponse;
import com.nol.advertisement.contract.dto.*;
import com.nol.advertisement.contract.entity.Contract;
import com.nol.advertisement.contract.service.ContractService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

/**
 * 계약 컨트롤러
 * 
 * <p>계약 관련 REST API 엔드포인트를 제공합니다.</p>
 * 
 * @author 과제 제출자
 */
@RestController
@RequestMapping("/contracts")
@RequiredArgsConstructor
public class ContractController {
    private final ContractService contractService;

    /**
     * 계약 생성
     * 
     * <p>새로운 광고 계약을 생성합니다.</p>
     * 
     * @param request 계약 생성 요청 DTO
     * @return 생성된 계약 정보
     */
    @PostMapping
    public ApiResponse<ContractResponse> createContract(@Valid @RequestBody ContractCreateRequest request) {
        ContractResponse response = contractService.createContract(request);
        return ApiResponse.success(response);
    }

    /**
     * 계약 상세 조회
     * 
     * <p>계약 ID로 계약 상세 정보를 조회합니다.</p>
     * 
     * @param id 계약 ID
     * @return 계약 상세 정보
     */
    @GetMapping("/{id}")
    public ApiResponse<ContractResponse> getContract(@PathVariable Long id) {
        ContractResponse response = contractService.getContract(id);
        return ApiResponse.success(response);
    }

    /**
     * 계약 목록 조회
     * 
     * <p>조건에 따라 계약 목록을 조회합니다. Pagination을 지원합니다.</p>
     * 
     * @param companyId 업체 ID (선택)
     * @param statuses 계약 상태 목록 (쉼표로 구분, 선택)
     * @param startDate 계약 시작일 범위 시작일 (선택)
     * @param endDate 계약 시작일 범위 종료일 (선택)
     * @param page 페이지 번호 (기본값: 0)
     * @param size 페이지 크기 (기본값: 5)
     * @return 계약 목록 및 페이지네이션 정보
     */
    @GetMapping
    public ApiResponse<ContractListResponse> getContracts(
            @RequestParam(required = false) Long companyId,
            @RequestParam(required = false) String statuses,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size
    ) {
        List<Contract.ContractStatus> statusList = null;
        if (statuses != null) {
            if (statuses.isEmpty()) {
                // 빈 문자열이면 빈 리스트로 설정하여 0건 조회되도록 함
                statusList = List.of();
            } else {
                statusList = Arrays.stream(statuses.split(","))
                        .map(String::trim)
                        .map(String::toUpperCase)
                        .map(Contract.ContractStatus::valueOf)
                        .collect(Collectors.toList());
            }
        }

        ContractListRequest request = ContractListRequest.builder()
                .companyId(companyId)
                .statuses(statusList)
                .startDate(startDate)
                .endDate(endDate)
                .page(page)
                .size(size)
                .build();

        ContractListResponse response = contractService.getContracts(request);
        return ApiResponse.success(response);
    }
}

