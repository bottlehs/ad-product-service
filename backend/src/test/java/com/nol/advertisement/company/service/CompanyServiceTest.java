package com.nol.advertisement.company.service;

import com.nol.advertisement.company.dto.CompanyResponse;
import com.nol.advertisement.company.entity.Company;
import com.nol.advertisement.company.repository.CompanyRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
@DisplayName("CompanyService 테스트")
class CompanyServiceTest {

    @Mock
    private CompanyRepository companyRepository;

    @InjectMocks
    private CompanyService companyService;

    private Company company1;
    private Company company2;

    @BeforeEach
    void setUp() {
        company1 = Company.builder()
                .id(10001L)
                .name("놀유니버스 그랜드 호텔")
                .type("호텔")
                .build();

        company2 = Company.builder()
                .id(10002L)
                .name("놀유니버스 시티 호텔 강남")
                .type("호텔")
                .build();
    }

    @Test
    @DisplayName("업체 검색 성공 - 키워드 포함")
    void searchCompanies_Success_WithKeyword() {
        // given
        String keyword = "놀유니버스";
        when(companyRepository.findByNameContaining(keyword.trim()))
                .thenReturn(List.of(company1, company2));

        // when
        List<CompanyResponse> companies = companyService.searchCompanies(keyword);

        // then
        assertThat(companies).hasSize(2);
        assertThat(companies.get(0).getName()).contains("놀유니버스");
    }

    @Test
    @DisplayName("업체 검색 성공 - 키워드 없음")
    void searchCompanies_Success_WithoutKeyword() {
        // when
        List<CompanyResponse> companies = companyService.searchCompanies(null);

        // then
        assertThat(companies).isEmpty();
    }
}

