package com.nol.advertisement.contract.repository;

import com.nol.advertisement.company.entity.Company;
import com.nol.advertisement.company.repository.CompanyRepository;
import com.nol.advertisement.contract.entity.Contract;
import com.nol.advertisement.product.entity.Product;
import com.nol.advertisement.product.repository.ProductRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@DisplayName("ContractRepository 테스트")
class ContractRepositoryTest {

    @Autowired
    private ContractRepository contractRepository;

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private ProductRepository productRepository;

    private Company company;
    private Product product;

    @BeforeEach
    void setUp() {
        // 테스트용 업체 생성
        company = Company.builder()
                .id(10001L)
                .name("테스트 업체")
                .type("호텔")
                .build();
        company = companyRepository.save(company);

        // 테스트용 상품 생성
        product = Product.builder()
                .name("테스트 상품")
                .description("테스트 설명")
                .build();
        product = productRepository.save(product);
    }

    @Test
    @DisplayName("계약을 정상적으로 저장한다")
    void saveContract() {
        // given
        Contract contract = Contract.builder()
                .company(company)
                .product(product)
                .startDate(LocalDate.now().plusDays(10))
                .endDate(LocalDate.now().plusDays(38))
                .amount(new BigDecimal("100000"))
                .status(Contract.ContractStatus.BEFORE_START)
                .build();

        // when
        Contract saved = contractRepository.save(contract);

        // then
        assertThat(saved.getId()).isNotNull();
        assertThat(saved.getCompany().getId()).isEqualTo(company.getId());
        assertThat(saved.getProduct().getId()).isEqualTo(product.getId());
    }

    @Test
    @DisplayName("업체 ID로 계약을 조회한다")
    void findByConditions_companyId() {
        // given
        Contract contract1 = createContract(company, product, LocalDate.now().plusDays(10), LocalDate.now().plusDays(38));
        Contract contract2 = createContract(company, product, LocalDate.now().plusDays(20), LocalDate.now().plusDays(48));
        contractRepository.save(contract1);
        contractRepository.save(contract2);

        // 다른 업체 생성
        Company otherCompany = Company.builder()
                .id(10002L)
                .name("다른 업체")
                .type("펜션")
                .build();
        otherCompany = companyRepository.save(otherCompany);
        Contract contract3 = createContract(otherCompany, product, LocalDate.now().plusDays(10), LocalDate.now().plusDays(38));
        contractRepository.save(contract3);

        Pageable pageable = PageRequest.of(0, 10);

        // when
        Page<Contract> result = contractRepository.findByConditions(
                company.getId(),
                null,
                null,
                null,
                pageable
        );

        // then
        assertThat(result.getContent()).hasSize(2);
        assertThat(result.getContent()).extracting(Contract::getCompany)
                .extracting(Company::getId)
                .containsOnly(company.getId());
    }

    @Test
    @DisplayName("상태로 계약을 조회한다")
    void findByConditions_statuses() {
        // given
        Contract contract1 = createContract(company, product, LocalDate.now().plusDays(10), LocalDate.now().plusDays(38));
        contract1.updateStatus(Contract.ContractStatus.BEFORE_START);
        contractRepository.save(contract1);

        Contract contract2 = createContract(company, product, LocalDate.now().minusDays(10), LocalDate.now().plusDays(10));
        contract2.updateStatus(Contract.ContractStatus.IN_PROGRESS);
        contractRepository.save(contract2);

        Contract contract3 = createContract(company, product, LocalDate.now().minusDays(20), LocalDate.now().minusDays(5));
        contract3.updateStatus(Contract.ContractStatus.ENDED);
        contractRepository.save(contract3);

        Pageable pageable = PageRequest.of(0, 10);

        // when
        Page<Contract> result = contractRepository.findByConditions(
                null,
                List.of(Contract.ContractStatus.BEFORE_START, Contract.ContractStatus.IN_PROGRESS),
                null,
                null,
                pageable
        );

        // then
        assertThat(result.getContent()).hasSize(2);
        assertThat(result.getContent()).extracting(Contract::getStatus)
                .containsOnly(Contract.ContractStatus.BEFORE_START, Contract.ContractStatus.IN_PROGRESS);
    }

    @Test
    @DisplayName("빈 상태 배열로 조회하면 결과가 없다")
    void findByConditions_emptyStatuses() {
        // given
        Contract contract = createContract(company, product, LocalDate.now().plusDays(10), LocalDate.now().plusDays(38));
        contractRepository.save(contract);

        Pageable pageable = PageRequest.of(0, 10);

        // when
        Page<Contract> result = contractRepository.findByConditions(
                null,
                List.of(), // 빈 배열
                null,
                null,
                pageable
        );

        // then
        assertThat(result.getContent()).isEmpty();
    }

    @Test
    @DisplayName("계약 기간이 겹치는 계약을 조회한다")
    void findByConditions_dateRange() {
        // given
        // 조회 기간: 2025-01-15 ~ 2025-02-15
        LocalDate searchStartDate = LocalDate.of(2025, 1, 15);
        LocalDate searchEndDate = LocalDate.of(2025, 2, 15);

        // 겹치는 계약: 2025-01-10 ~ 2025-01-20
        Contract contract1 = createContract(
                company, product,
                LocalDate.of(2025, 1, 10),
                LocalDate.of(2025, 1, 20)
        );
        contractRepository.save(contract1);

        // 겹치는 계약: 2025-02-10 ~ 2025-02-20
        Contract contract2 = createContract(
                company, product,
                LocalDate.of(2025, 2, 10),
                LocalDate.of(2025, 2, 20)
        );
        contractRepository.save(contract2);

        // 겹치지 않는 계약: 2025-01-01 ~ 2025-01-10
        Contract contract3 = createContract(
                company, product,
                LocalDate.of(2025, 1, 1),
                LocalDate.of(2025, 1, 10)
        );
        contractRepository.save(contract3);

        // 겹치지 않는 계약: 2025-02-20 ~ 2025-03-01
        Contract contract4 = createContract(
                company, product,
                LocalDate.of(2025, 2, 20),
                LocalDate.of(2025, 3, 1)
        );
        contractRepository.save(contract4);

        Pageable pageable = PageRequest.of(0, 10);

        // when
        Page<Contract> result = contractRepository.findByConditions(
                null,
                null,
                searchStartDate,
                searchEndDate,
                pageable
        );

        // then
        assertThat(result.getContent()).hasSize(2);
        assertThat(result.getContent()).extracting(Contract::getId)
                .containsExactlyInAnyOrder(contract1.getId(), contract2.getId());
    }

    @Test
    @DisplayName("계약일 기준 내림차순으로 정렬된다")
    void findByConditions_orderByCreatedAtDesc() {
        // given
        Contract contract1 = createContract(company, product, LocalDate.now().plusDays(10), LocalDate.now().plusDays(38));
        contractRepository.save(contract1);

        // 약간의 지연을 주기 위해
        try {
            Thread.sleep(10);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        Contract contract2 = createContract(company, product, LocalDate.now().plusDays(20), LocalDate.now().plusDays(48));
        contractRepository.save(contract2);

        Pageable pageable = PageRequest.of(0, 10);

        // when
        Page<Contract> result = contractRepository.findByConditions(
                null,
                null,
                null,
                null,
                pageable
        );

        // then
        List<Contract> content = result.getContent();
        assertThat(content).hasSize(2);
        // 최신 계약이 먼저 나와야 함
        assertThat(content.get(0).getCreatedAt()).isAfterOrEqualTo(content.get(1).getCreatedAt());
    }

    @Test
    @DisplayName("Pagination이 정상적으로 동작한다")
    void findByConditions_pagination() {
        // given
        for (int i = 0; i < 7; i++) {
            Contract contract = createContract(company, product, LocalDate.now().plusDays(10 + i), LocalDate.now().plusDays(38 + i));
            contractRepository.save(contract);
        }

        Pageable pageable = PageRequest.of(0, 5);

        // when
        Page<Contract> result = contractRepository.findByConditions(
                null,
                null,
                null,
                null,
                pageable
        );

        // then
        assertThat(result.getContent()).hasSize(5);
        assertThat(result.getTotalElements()).isEqualTo(7);
        assertThat(result.getTotalPages()).isEqualTo(2);
        assertThat(result.getNumber()).isEqualTo(0);
        assertThat(result.getSize()).isEqualTo(5);
    }

    private Contract createContract(Company company, Product product, LocalDate startDate, LocalDate endDate) {
        return Contract.builder()
                .company(company)
                .product(product)
                .startDate(startDate)
                .endDate(endDate)
                .amount(new BigDecimal("100000"))
                .status(Contract.ContractStatus.BEFORE_START)
                .build();
    }
}
