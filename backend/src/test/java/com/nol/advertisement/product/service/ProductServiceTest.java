package com.nol.advertisement.product.service;

import com.nol.advertisement.product.dto.ProductResponse;
import com.nol.advertisement.product.entity.Product;
import com.nol.advertisement.product.repository.ProductRepository;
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
@DisplayName("ProductService 테스트")
class ProductServiceTest {

    @Mock
    private ProductRepository productRepository;

    @InjectMocks
    private ProductService productService;

    private Product product;

    @BeforeEach
    void setUp() {
        product = Product.builder()
                .id(1L)
                .name("노출 보장화 광고")
                .description("고객이 활발하게 탐색하는 지면에 최적화되어 숙소가 유동적으로 노출됩니다.")
                .build();
    }

    @Test
    @DisplayName("상품 목록 조회 성공")
    void getAllProducts_Success() {
        // given
        when(productRepository.findAll()).thenReturn(List.of(product));

        // when
        List<ProductResponse> products = productService.getAllProducts();

        // then
        assertThat(products).hasSize(1);
        assertThat(products.get(0).getName()).isEqualTo("노출 보장화 광고");
    }
}

