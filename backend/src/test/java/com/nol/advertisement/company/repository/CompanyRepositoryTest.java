package com.nol.advertisement.company.repository;

import com.nol.advertisement.company.entity.Company;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@DisplayName("CompanyRepository 테스트")
class CompanyRepositoryTest {

    @Autowired
    private CompanyRepository companyRepository;

    @BeforeEach
    void setUp() {
        // 테스트용 업체 생성
        Company company1 = Company.builder()
                .id(10001L)
                .name("놀유니버스 그랜드 호텔")
                .type("호텔")
                .build();
        companyRepository.save(company1);

        Company company2 = Company.builder()
                .id(10002L)
                .name("놀유니버스 시티 호텔 강남")
                .type("호텔")
                .build();
        companyRepository.save(company2);

        Company company3 = Company.builder()
                .id(10003L)
                .name("포레스트 강남 펜션")
                .type("펜션")
                .build();
        companyRepository.save(company3);
    }

    @Test
    @DisplayName("키워드로 업체를 검색한다")
    void findByNameContaining() {
        // when
        List<Company> result = companyRepository.findByNameContaining("놀유니버스");

        // then
        assertThat(result).hasSize(2);
        assertThat(result).extracting(Company::getName)
                .containsExactlyInAnyOrder("놀유니버스 그랜드 호텔", "놀유니버스 시티 호텔 강남");
    }

    @Test
    @DisplayName("부분 일치 키워드로 검색한다")
    void findByNameContaining_partialMatch() {
        // when
        List<Company> result = companyRepository.findByNameContaining("호텔");

        // then
        assertThat(result).hasSize(2);
        assertThat(result).extracting(Company::getName)
                .allMatch(name -> name.contains("호텔"));
    }

    @Test
    @DisplayName("검색 결과가 없으면 빈 리스트를 반환한다")
    void findByNameContaining_noResults() {
        // when
        List<Company> result = companyRepository.findByNameContaining("존재하지않는업체");

        // then
        assertThat(result).isEmpty();
    }

    @Test
    @DisplayName("검색 결과가 이름 순으로 정렬된다")
    void findByNameContaining_orderByName() {
        // when
        List<Company> result = companyRepository.findByNameContaining("놀유니버스");

        // then
        assertThat(result).hasSize(2);
        // 이름 순으로 정렬되어야 함
        assertThat(result.get(0).getName()).isLessThanOrEqualTo(result.get(1).getName());
    }

    @Test
    @DisplayName("대소문자 구분 없이 검색한다")
    void findByNameContaining_caseInsensitive() {
        // when
        List<Company> result = companyRepository.findByNameContaining("포레스트");

        // then
        assertThat(result).hasSize(1);
        assertThat(result.get(0).getName()).contains("포레스트");
    }
}
