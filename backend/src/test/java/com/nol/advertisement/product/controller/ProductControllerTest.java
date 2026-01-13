package com.nol.advertisement.product.controller;

import com.nol.advertisement.product.dto.ProductResponse;
import com.nol.advertisement.product.service.ProductService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ProductController.class)
@DisplayName("ProductController 테스트")
class ProductControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ProductService productService;

    @Test
    @DisplayName("모든 상품을 조회한다")
    void getAllProducts_Success() throws Exception {
        // given
        List<ProductResponse> products = List.of(
                ProductResponse.builder()
                        .id(1L)
                        .name("노출 보장화 광고")
                        .description("고객이 활발하게 탐색하는 지면에 최적화되어 숙소가 유동적으로 노출됩니다.")
                        .build()
        );

        when(productService.getAllProducts()).thenReturn(products);

        // when & then
        mockMvc.perform(get("/products"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").isArray())
                .andExpect(jsonPath("$.data.length()").value(1))
                .andExpect(jsonPath("$.data[0].id").value(1L))
                .andExpect(jsonPath("$.data[0].name").value("노출 보장화 광고"))
                .andExpect(jsonPath("$.data[0].description").value("고객이 활발하게 탐색하는 지면에 최적화되어 숙소가 유동적으로 노출됩니다."));
    }

    @Test
    @DisplayName("상품이 없으면 빈 배열을 반환한다")
    void getAllProducts_empty() throws Exception {
        // given
        when(productService.getAllProducts()).thenReturn(List.of());

        // when & then
        mockMvc.perform(get("/products"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").isArray())
                .andExpect(jsonPath("$.data.length()").value(0));
    }

    @Test
    @DisplayName("여러 상품을 정상적으로 조회한다")
    void getAllProducts_multiple() throws Exception {
        // given
        List<ProductResponse> products = List.of(
                ProductResponse.builder()
                        .id(1L)
                        .name("노출 보장화 광고")
                        .description("설명1")
                        .build(),
                ProductResponse.builder()
                        .id(2L)
                        .name("프리미엄 광고")
                        .description("설명2")
                        .build()
        );

        when(productService.getAllProducts()).thenReturn(products);

        // when & then
        mockMvc.perform(get("/products"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").isArray())
                .andExpect(jsonPath("$.data.length()").value(2));
    }
}
