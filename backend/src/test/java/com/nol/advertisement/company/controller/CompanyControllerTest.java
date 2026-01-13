package com.nol.advertisement.company.controller;

import com.nol.advertisement.company.dto.CompanyResponse;
import com.nol.advertisement.company.service.CompanyService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(CompanyController.class)
@DisplayName("CompanyController 테스트")
class CompanyControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private CompanyService companyService;

    @Test
    @DisplayName("키워드로 업체를 검색한다")
    void searchCompanies_withKeyword() throws Exception {
        // given
        List<CompanyResponse> companies = List.of(
                CompanyResponse.builder()
                        .id(10001L)
                        .name("놀유니버스 그랜드 호텔")
                        .type("호텔")
                        .build()
        );

        when(companyService.searchCompanies("놀유니버스")).thenReturn(companies);

        // when & then
        mockMvc.perform(get("/companies")
                        .param("keyword", "놀유니버스"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").isArray())
                .andExpect(jsonPath("$.data.length()").value(1))
                .andExpect(jsonPath("$.data[0].id").value(10001L))
                .andExpect(jsonPath("$.data[0].name").value("놀유니버스 그랜드 호텔"))
                .andExpect(jsonPath("$.data[0].type").value("호텔"));
    }

    @Test
    @DisplayName("키워드 없이 모든 업체를 조회한다")
    void searchCompanies_withoutKeyword() throws Exception {
        // given
        List<CompanyResponse> companies = List.of(
                CompanyResponse.builder()
                        .id(10001L)
                        .name("놀유니버스 그랜드 호텔")
                        .type("호텔")
                        .build(),
                CompanyResponse.builder()
                        .id(10002L)
                        .name("놀유니버스 시티 호텔 강남")
                        .type("호텔")
                        .build()
        );

        when(companyService.searchCompanies(null)).thenReturn(companies);

        // when & then
        mockMvc.perform(get("/companies"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").isArray())
                .andExpect(jsonPath("$.data.length()").value(2));
    }

    @Test
    @DisplayName("검색 결과가 없으면 빈 배열을 반환한다")
    void searchCompanies_noResults() throws Exception {
        // given
        when(companyService.searchCompanies("존재하지않는업체")).thenReturn(List.of());

        // when & then
        mockMvc.perform(get("/companies")
                        .param("keyword", "존재하지않는업체"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").isArray())
                .andExpect(jsonPath("$.data.length()").value(0));
    }
}
