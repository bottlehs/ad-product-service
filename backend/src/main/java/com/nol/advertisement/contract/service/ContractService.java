package com.nol.advertisement.contract.service;

import com.nol.advertisement.common.constants.ContractConstants;
import com.nol.advertisement.common.constants.ErrorCodes;
import com.nol.advertisement.common.exception.BusinessException;
import com.nol.advertisement.company.entity.Company;
import com.nol.advertisement.company.repository.CompanyRepository;
import com.nol.advertisement.contract.dto.*;
import com.nol.advertisement.contract.entity.Contract;
import com.nol.advertisement.contract.repository.ContractRepository;
import com.nol.advertisement.product.entity.Product;
import com.nol.advertisement.product.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

/**
 * 계약 서비스
 * 
 * <p>계약 생성, 조회, 상태 관리 등의 비즈니스 로직을 처리합니다.</p>
 * 
 * @author 과제 제출자
 */
@Service
@RequiredArgsConstructor
@Transactional
public class ContractService {
    private final ContractRepository contractRepository;
    private final CompanyRepository companyRepository;
    private final ProductRepository productRepository;

    /**
     * 계약 생성
     * 
     * <p>새로운 광고 계약을 생성합니다. 계약 생성 전에 다음을 검증합니다:</p>
     * <ul>
     *   <li>업체 존재 여부</li>
     *   <li>상품 존재 여부</li>
     *   <li>계약 기간 유효성 (시작일 오늘 이후, 종료일 시작일+28일 이후)</li>
     * </ul>
     * 
     * @param request 계약 생성 요청 DTO
     * @return 생성된 계약 정보
     * @throws BusinessException 업체/상품 미존재 또는 계약 기간이 유효하지 않은 경우
     */
    public ContractResponse createContract(ContractCreateRequest request) {
        // 업체 조회
        Company company = companyRepository.findById(request.getCompanyId())
                .orElseThrow(() -> new BusinessException(ErrorCodes.COMPANY_NOT_FOUND, "업체를 찾을 수 없습니다.", HttpStatus.NOT_FOUND));

        // 상품 조회
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new BusinessException(ErrorCodes.PRODUCT_NOT_FOUND, "상품을 찾을 수 없습니다.", HttpStatus.NOT_FOUND));

        // 계약 기간 검증
        validateContractPeriod(request.getStartDate(), request.getEndDate());

        // 계약 생성
        Contract contract = Contract.builder()
                .company(company)
                .product(product)
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .amount(request.getAmount())
                .status(calculateInitialStatus(request.getStartDate()))
                .build();

        Contract savedContract = contractRepository.save(contract);
        return ContractResponse.from(savedContract);
    }

    /**
     * 계약 상세 조회
     * 
     * <p>계약 ID로 계약 상세 정보를 조회합니다. 조회 시 현재 날짜 기준으로
     * 계약 상태를 재계산하여 최신 상태를 반환합니다.</p>
     * 
     * @param id 계약 ID
     * @return 계약 상세 정보
     * @throws BusinessException 계약을 찾을 수 없는 경우
     */
    @Transactional(readOnly = true)
    public ContractResponse getContract(Long id) {
        Contract contract = contractRepository.findById(id)
                .orElseThrow(() -> new BusinessException(ErrorCodes.CONTRACT_NOT_FOUND, "계약을 찾을 수 없습니다.", HttpStatus.NOT_FOUND));

        // 상태 업데이트 (조회 시 현재 상태로 재계산)
        Contract.ContractStatus currentStatus = calculateStatus(contract);
        if (contract.getStatus() != currentStatus && contract.getStatus() != Contract.ContractStatus.CANCELLED) {
            contract = updateContractStatus(contract, currentStatus);
        }

        return ContractResponse.from(contract);
    }

    /**
     * 계약 목록 조회
     * 
     * <p>조건에 따라 계약 목록을 조회합니다. 조회 조건은 다음과 같습니다:</p>
     * <ul>
     *   <li>업체 ID (선택)</li>
     *   <li>계약 상태 목록 (선택, 빈 리스트면 0건 조회)</li>
     *   <li>계약 시작일 범위 (선택, 조회 기간과 겹치는 계약만 조회)</li>
     * </ul>
     * 
     * <p>조회된 각 계약의 상태를 현재 날짜 기준으로 재계산하여 최신 상태를 반환합니다.</p>
     * 
     * @param request 계약 목록 조회 요청 DTO
     * @return 계약 목록 및 페이지네이션 정보
     */
    @Transactional(readOnly = true)
    public ContractListResponse getContracts(ContractListRequest request) {
        Pageable pageable = PageRequest.of(request.getPage(), request.getSize());
        
        Page<Contract> contractPage = contractRepository.findByConditions(
                request.getCompanyId(),
                request.getStatuses(),
                request.getStartDate(),
                request.getEndDate(),
                pageable
        );

        List<ContractResponse> content = contractPage.getContent().stream()
                .map(contract -> {
                    // 상태 재계산
                    Contract.ContractStatus currentStatus = calculateStatus(contract);
                    if (contract.getStatus() != currentStatus && contract.getStatus() != Contract.ContractStatus.CANCELLED) {
                        contract = updateContractStatus(contract, currentStatus);
                    }
                    return ContractResponse.from(contract);
                })
                .collect(Collectors.toList());

        return ContractListResponse.builder()
                .content(content)
                .page(contractPage.getNumber())
                .size(contractPage.getSize())
                .totalElements(contractPage.getTotalElements())
                .totalPages(contractPage.getTotalPages())
                .build();
    }

    /**
     * 계약 기간 검증
     * 
     * <p>계약 시작일과 종료일의 유효성을 검증합니다:</p>
     * <ul>
     *   <li>시작일은 오늘 이후여야 합니다.</li>
     *   <li>종료일은 시작일로부터 최소 {@link ContractConstants#MIN_CONTRACT_PERIOD_DAYS}일 이후여야 합니다.</li>
     * </ul>
     * 
     * @param startDate 계약 시작일
     * @param endDate 계약 종료일
     * @throws BusinessException 계약 기간이 유효하지 않은 경우
     */
    private void validateContractPeriod(LocalDate startDate, LocalDate endDate) {
        LocalDate today = LocalDate.now();
        
        if (startDate.isBefore(today)) {
            throw new BusinessException(ErrorCodes.INVALID_START_DATE, "계약 시작일은 오늘 이후여야 합니다.", HttpStatus.BAD_REQUEST);
        }

        LocalDate minEndDate = startDate.plusDays(ContractConstants.MIN_CONTRACT_PERIOD_DAYS);
        if (endDate.isBefore(minEndDate)) {
            throw new BusinessException(ErrorCodes.INVALID_END_DATE, 
                    String.format("계약 종료일은 계약 시작일로부터 최소 %d일 이후여야 합니다.", ContractConstants.MIN_CONTRACT_PERIOD_DAYS),
                    HttpStatus.BAD_REQUEST);
        }
    }

    /**
     * 계약 초기 상태 계산
     * 
     * <p>계약 생성 시점의 계약 상태를 계산합니다:</p>
     * <ul>
     *   <li>시작일이 오늘 이후면 {@link Contract.ContractStatus#BEFORE_START}</li>
     *   <li>그 외의 경우 {@link Contract.ContractStatus#IN_PROGRESS}</li>
     * </ul>
     * 
     * @param startDate 계약 시작일
     * @return 계산된 계약 상태
     */
    private Contract.ContractStatus calculateInitialStatus(LocalDate startDate) {
        LocalDate today = LocalDate.now();
        if (startDate.isAfter(today)) {
            return Contract.ContractStatus.BEFORE_START;
        }
        return Contract.ContractStatus.IN_PROGRESS;
    }

    /**
     * 계약 상태 계산
     * 
     * <p>현재 날짜 기준으로 계약 상태를 계산합니다:</p>
     * <ul>
     *   <li>취소된 계약은 상태 변경하지 않음</li>
     *   <li>오늘이 시작일 이전이면 {@link Contract.ContractStatus#BEFORE_START}</li>
     *   <li>오늘이 종료일 이후면 {@link Contract.ContractStatus#ENDED}</li>
     *   <li>그 외의 경우 {@link Contract.ContractStatus#IN_PROGRESS}</li>
     * </ul>
     * 
     * @param contract 계약 엔티티
     * @return 계산된 계약 상태
     */
    private Contract.ContractStatus calculateStatus(Contract contract) {
        // 취소된 계약은 상태 변경하지 않음
        if (contract.getStatus() == Contract.ContractStatus.CANCELLED) {
            return Contract.ContractStatus.CANCELLED;
        }

        LocalDate today = LocalDate.now();
        
        if (today.isBefore(contract.getStartDate())) {
            return Contract.ContractStatus.BEFORE_START;
        }
        
        if (today.isAfter(contract.getEndDate())) {
            return Contract.ContractStatus.ENDED;
        }
        
        return Contract.ContractStatus.IN_PROGRESS;
    }

    /**
     * 계약 상태 업데이트
     * 
     * <p>계약의 상태를 새로운 상태로 업데이트합니다.
     * 취소된 계약은 상태 변경되지 않습니다.</p>
     * 
     * @param contract 계약 엔티티
     * @param newStatus 새로운 계약 상태
     * @return 상태가 업데이트된 계약 엔티티
     */
    @Transactional
    private Contract updateContractStatus(Contract contract, Contract.ContractStatus newStatus) {
        contract.updateStatus(newStatus);
        return contractRepository.save(contract);
    }
}

