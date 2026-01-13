package com.nol.advertisement.contract.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.nol.advertisement.contract.dto.ContractListResponse;
import com.nol.advertisement.contract.dto.ContractResponse;
import com.nol.advertisement.contract.entity.Contract;
import com.nol.advertisement.contract.service.ContractService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ContractController.class)
@DisplayName("ContractController 테스트")
class ContractControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ContractService contractService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    @DisplayName("계약 생성 API 테스트")
    void createContract_Success() throws Exception {
        // given
        ContractResponse response = ContractResponse.builder()
                .id(1L)
                .companyId(10001L)
                .companyName("놀유니버스 그랜드 호텔")
                .productId(1L)
                .productName("노출 보장화 광고")
                .startDate(LocalDate.now().plusDays(10))
                .endDate(LocalDate.now().plusDays(38))
                .amount(new BigDecimal("100000"))
                .status("집행전")
                .build();

        when(contractService.createContract(any())).thenReturn(response);

        String requestBody = """
                {
                    "companyId": 10001,
                    "productId": 1,
                    "startDate": "%s",
                    "endDate": "%s",
                    "amount": 100000
                }
                """.formatted(
                LocalDate.now().plusDays(10),
                LocalDate.now().plusDays(38)
        );

        // when & then
        mockMvc.perform(post("/contracts")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.id").value(1L))
                .andExpect(jsonPath("$.data.companyName").value("놀유니버스 그랜드 호텔"))
                .andExpect(jsonPath("$.data.status").value("집행전"));
    }

    @Test
    @DisplayName("계약 상세 조회 API 테스트")
    void getContract_Success() throws Exception {
        // given
        ContractResponse response = ContractResponse.builder()
                .id(1L)
                .companyId(10001L)
                .companyName("놀유니버스 그랜드 호텔")
                .productId(1L)
                .productName("노출 보장화 광고")
                .startDate(LocalDate.now().plusDays(10))
                .endDate(LocalDate.now().plusDays(38))
                .amount(new BigDecimal("100000"))
                .status("집행전")
                .build();

        when(contractService.getContract(1L)).thenReturn(response);

        // when & then
        mockMvc.perform(get("/contracts/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.id").value(1L))
                .andExpect(jsonPath("$.data.companyName").value("놀유니버스 그랜드 호텔"));
    }

    @Test
    @DisplayName("계약 목록 조회 API 테스트")
    void getContracts_Success() throws Exception {
        // given
        ContractResponse contract1 = ContractResponse.builder()
                .id(1L)
                .companyName("놀유니버스 그랜드 호텔")
                .productName("노출 보장화 광고")
                .status("집행전")
                .build();

        ContractResponse contract2 = ContractResponse.builder()
                .id(2L)
                .companyName("놀유니버스 시티 호텔 강남")
                .productName("노출 보장화 광고")
                .status("진행중")
                .build();

        ContractListResponse listResponse = ContractListResponse.builder()
                .content(List.of(contract1, contract2))
                .page(0)
                .size(5)
                .totalElements(2L)
                .totalPages(1)
                .build();

        when(contractService.getContracts(any())).thenReturn(listResponse);

        // when & then
        mockMvc.perform(get("/contracts")
                        .param("page", "0")
                        .param("size", "5"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.content").isArray())
                .andExpect(jsonPath("$.data.content.length()").value(2))
                .andExpect(jsonPath("$.data.totalElements").value(2L));
    }

    @Test
    @DisplayName("계약 목록 조회 - 상태 필터 테스트")
    void getContracts_withStatusFilter() throws Exception {
        // given
        ContractListResponse listResponse = ContractListResponse.builder()
                .content(List.of())
                .page(0)
                .size(5)
                .totalElements(0L)
                .totalPages(0)
                .build();

        when(contractService.getContracts(any())).thenReturn(listResponse);

        // when & then
        mockMvc.perform(get("/contracts")
                        .param("statuses", "BEFORE_START,IN_PROGRESS"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));
    }

    @Test
    @DisplayName("계약 목록 조회 - 빈 상태 배열로 0건 조회")
    void getContracts_emptyStatuses() throws Exception {
        // given
        ContractListResponse listResponse = ContractListResponse.builder()
                .content(List.of())
                .page(0)
                .size(5)
                .totalElements(0L)
                .totalPages(0)
                .build();

        when(contractService.getContracts(any())).thenReturn(listResponse);

        // when & then
        mockMvc.perform(get("/contracts")
                        .param("statuses", ""))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.content").isArray())
                .andExpect(jsonPath("$.data.content.length()").value(0));
    }

    @Test
    @DisplayName("계약 목록 조회 - 날짜 범위 필터 테스트")
    void getContracts_withDateRange() throws Exception {
        // given
        ContractListResponse listResponse = ContractListResponse.builder()
                .content(List.of())
                .page(0)
                .size(5)
                .totalElements(0L)
                .totalPages(0)
                .build();

        when(contractService.getContracts(any())).thenReturn(listResponse);

        // when & then
        mockMvc.perform(get("/contracts")
                        .param("startDate", "2025-01-01")
                        .param("endDate", "2025-12-31"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));
    }

    @Test
    @DisplayName("계약 목록 조회 - 업체 ID 필터 테스트")
    void getContracts_withCompanyId() throws Exception {
        // given
        ContractListResponse listResponse = ContractListResponse.builder()
                .content(List.of())
                .page(0)
                .size(5)
                .totalElements(0L)
                .totalPages(0)
                .build();

        when(contractService.getContracts(any())).thenReturn(listResponse);

        // when & then
        mockMvc.perform(get("/contracts")
                        .param("companyId", "10001"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));
    }

    @Test
    @DisplayName("계약 목록 조회 - Pagination 테스트")
    void getContracts_pagination() throws Exception {
        // given
        ContractListResponse listResponse = ContractListResponse.builder()
                .content(List.of())
                .page(1)
                .size(5)
                .totalElements(10L)
                .totalPages(2)
                .build();

        when(contractService.getContracts(any())).thenReturn(listResponse);

        // when & then
        mockMvc.perform(get("/contracts")
                        .param("page", "1")
                        .param("size", "5"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.page").value(1))
                .andExpect(jsonPath("$.data.size").value(5))
                .andExpect(jsonPath("$.data.totalPages").value(2));
    }
}

