package com.nol.advertisement.contract.service;

import com.nol.advertisement.common.exception.BusinessException;
import com.nol.advertisement.company.entity.Company;
import com.nol.advertisement.company.repository.CompanyRepository;
import com.nol.advertisement.contract.dto.ContractCreateRequest;
import com.nol.advertisement.contract.dto.ContractListRequest;
import com.nol.advertisement.contract.dto.ContractResponse;
import com.nol.advertisement.contract.entity.Contract;
import com.nol.advertisement.contract.repository.ContractRepository;
import com.nol.advertisement.product.entity.Product;
import com.nol.advertisement.product.repository.ProductRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("ContractService 테스트")
class ContractServiceTest {

    @Mock
    private ContractRepository contractRepository;

    @Mock
    private CompanyRepository companyRepository;

    @Mock
    private ProductRepository productRepository;

    @InjectMocks
    private ContractService contractService;

    private Company company;
    private Product product;

    @BeforeEach
    void setUp() {
        company = Company.builder()
                .id(10001L)
                .name("놀유니버스 그랜드 호텔")
                .type("호텔")
                .build();

        product = Product.builder()
                .id(1L)
                .name("노출 보장화 광고")
                .description("고객이 활발하게 탐색하는 지면에 최적화되어 숙소가 유동적으로 노출됩니다.")
                .build();
    }

    @Test
    @DisplayName("계약 생성 성공 - 집행전 상태")
    void createContract_Success_BeforeStart() {
        // given
        LocalDate startDate = LocalDate.now().plusDays(10);
        LocalDate endDate = startDate.plusDays(28);
        ContractCreateRequest request = ContractCreateRequest.builder()
                .companyId(10001L)
                .productId(1L)
                .startDate(startDate)
                .endDate(endDate)
                .amount(new BigDecimal("100000"))
                .build();

        Contract savedContract = Contract.builder()
                .id(1L)
                .company(company)
                .product(product)
                .startDate(startDate)
                .endDate(endDate)
                .amount(new BigDecimal("100000"))
                .status(Contract.ContractStatus.BEFORE_START)
                .build();

        when(companyRepository.findById(10001L)).thenReturn(Optional.of(company));
        when(productRepository.findById(1L)).thenReturn(Optional.of(product));
        when(contractRepository.save(any(Contract.class))).thenReturn(savedContract);

        // when
        ContractResponse response = contractService.createContract(request);

        // then
        assertThat(response).isNotNull();
        assertThat(response.getId()).isEqualTo(1L);
        assertThat(response.getStatus()).isEqualTo("집행전");
        verify(contractRepository, times(1)).save(any(Contract.class));
    }

    @Test
    @DisplayName("계약 생성 성공 - 진행중 상태")
    void createContract_Success_InProgress() {
        // given
        LocalDate startDate = LocalDate.now().minusDays(5);
        LocalDate endDate = startDate.plusDays(30);
        ContractCreateRequest request = ContractCreateRequest.builder()
                .companyId(10001L)
                .productId(1L)
                .startDate(startDate)
                .endDate(endDate)
                .amount(new BigDecimal("100000"))
                .build();

        Contract savedContract = Contract.builder()
                .id(1L)
                .company(company)
                .product(product)
                .startDate(startDate)
                .endDate(endDate)
                .amount(new BigDecimal("100000"))
                .status(Contract.ContractStatus.IN_PROGRESS)
                .build();

        when(companyRepository.findById(10001L)).thenReturn(Optional.of(company));
        when(productRepository.findById(1L)).thenReturn(Optional.of(product));
        when(contractRepository.save(any(Contract.class))).thenReturn(savedContract);

        // when
        ContractResponse response = contractService.createContract(request);

        // then
        assertThat(response).isNotNull();
        assertThat(response.getStatus()).isEqualTo("진행중");
    }

    @Test
    @DisplayName("계약 생성 실패 - 업체를 찾을 수 없음")
    void createContract_Fail_CompanyNotFound() {
        // given
        ContractCreateRequest request = ContractCreateRequest.builder()
                .companyId(99999L)
                .productId(1L)
                .startDate(LocalDate.now().plusDays(10))
                .endDate(LocalDate.now().plusDays(38))
                .amount(new BigDecimal("100000"))
                .build();

        when(companyRepository.findById(99999L)).thenReturn(Optional.empty());

        // when & then
        assertThatThrownBy(() -> contractService.createContract(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("업체를 찾을 수 없습니다");
    }

    @Test
    @DisplayName("계약 생성 실패 - 상품을 찾을 수 없음")
    void createContract_Fail_ProductNotFound() {
        // given
        ContractCreateRequest request = ContractCreateRequest.builder()
                .companyId(10001L)
                .productId(99999L)
                .startDate(LocalDate.now().plusDays(10))
                .endDate(LocalDate.now().plusDays(38))
                .amount(new BigDecimal("100000"))
                .build();

        when(companyRepository.findById(10001L)).thenReturn(Optional.of(company));
        when(productRepository.findById(99999L)).thenReturn(Optional.empty());

        // when & then
        assertThatThrownBy(() -> contractService.createContract(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("상품을 찾을 수 없습니다");
    }

    @Test
    @DisplayName("계약 생성 실패 - 시작일이 오늘 이전")
    void createContract_Fail_InvalidStartDate() {
        // given
        ContractCreateRequest request = ContractCreateRequest.builder()
                .companyId(10001L)
                .productId(1L)
                .startDate(LocalDate.now().minusDays(1))
                .endDate(LocalDate.now().plusDays(27))
                .amount(new BigDecimal("100000"))
                .build();

        when(companyRepository.findById(10001L)).thenReturn(Optional.of(company));
        when(productRepository.findById(1L)).thenReturn(Optional.of(product));

        // when & then
        assertThatThrownBy(() -> contractService.createContract(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("계약 시작일은 오늘 이후여야 합니다");
    }

    @Test
    @DisplayName("계약 생성 실패 - 종료일이 시작일 + 28일 미만")
    void createContract_Fail_InvalidEndDate() {
        // given
        LocalDate startDate = LocalDate.now().plusDays(10);
        ContractCreateRequest request = ContractCreateRequest.builder()
                .companyId(10001L)
                .productId(1L)
                .startDate(startDate)
                .endDate(startDate.plusDays(27))
                .amount(new BigDecimal("100000"))
                .build();

        when(companyRepository.findById(10001L)).thenReturn(Optional.of(company));
        when(productRepository.findById(1L)).thenReturn(Optional.of(product));

        // when & then
        assertThatThrownBy(() -> contractService.createContract(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("계약 종료일은 계약 시작일로부터 최소 28일 이후여야 합니다");
    }

    @Test
    @DisplayName("계약 상세 조회 성공")
    void getContract_Success() {
        // given
        Long contractId = 1L;
        Contract contract = Contract.builder()
                .id(contractId)
                .company(company)
                .product(product)
                .startDate(LocalDate.now().plusDays(10))
                .endDate(LocalDate.now().plusDays(38))
                .amount(new BigDecimal("100000"))
                .status(Contract.ContractStatus.BEFORE_START)
                .build();

        when(contractRepository.findById(contractId)).thenReturn(Optional.of(contract));

        // when
        ContractResponse response = contractService.getContract(contractId);

        // then
        assertThat(response).isNotNull();
        assertThat(response.getId()).isEqualTo(contractId);
        assertThat(response.getCompanyName()).isEqualTo(company.getName());
        assertThat(response.getProductName()).isEqualTo(product.getName());
    }

    @Test
    @DisplayName("계약 상세 조회 실패 - 계약을 찾을 수 없음")
    void getContract_Fail_NotFound() {
        // given
        Long contractId = 99999L;
        when(contractRepository.findById(contractId)).thenReturn(Optional.empty());

        // when & then
        assertThatThrownBy(() -> contractService.getContract(contractId))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("계약을 찾을 수 없습니다");
    }

    @Test
    @DisplayName("계약 목록 조회 성공")
    void getContracts_Success() {
        // given
        Contract contract1 = Contract.builder()
                .id(1L)
                .company(company)
                .product(product)
                .startDate(LocalDate.now().plusDays(10))
                .endDate(LocalDate.now().plusDays(38))
                .amount(new BigDecimal("100000"))
                .status(Contract.ContractStatus.BEFORE_START)
                .build();

        Contract contract2 = Contract.builder()
                .id(2L)
                .company(company)
                .product(product)
                .startDate(LocalDate.now().minusDays(5))
                .endDate(LocalDate.now().plusDays(25))
                .amount(new BigDecimal("200000"))
                .status(Contract.ContractStatus.IN_PROGRESS)
                .build();

        Pageable pageable = PageRequest.of(0, 5);
        Page<Contract> contractPage = new PageImpl<>(List.of(contract1, contract2), pageable, 2);

        ContractListRequest request = ContractListRequest.builder()
                .page(0)
                .size(5)
                .build();

        when(contractRepository.findByConditions(
                null, null, null, null, pageable
        )).thenReturn(contractPage);

        // when
        var response = contractService.getContracts(request);

        // then
        assertThat(response).isNotNull();
        assertThat(response.getContent()).hasSize(2);
        assertThat(response.getTotalElements()).isEqualTo(2);
        assertThat(response.getTotalPages()).isEqualTo(1);
    }
}

