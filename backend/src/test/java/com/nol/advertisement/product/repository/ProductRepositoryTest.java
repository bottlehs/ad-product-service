package com.nol.advertisement.product.repository;

import com.nol.advertisement.product.entity.Product;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@DisplayName("ProductRepository 테스트")
class ProductRepositoryTest {

    @Autowired
    private ProductRepository productRepository;

    @BeforeEach
    void setUp() {
        // 테스트용 상품 생성
        Product product1 = Product.builder()
                .name("노출 보장화 광고")
                .description("고객이 활발하게 탐색하는 지면에 최적화되어 숙소가 유동적으로 노출됩니다.")
                .build();
        productRepository.save(product1);

        Product product2 = Product.builder()
                .name("프리미엄 광고")
                .description("프리미엄 광고 설명")
                .build();
        productRepository.save(product2);
    }

    @Test
    @DisplayName("모든 상품을 조회한다")
    void findAll() {
        // when
        List<Product> result = productRepository.findAll();

        // then
        assertThat(result).hasSize(2);
        assertThat(result).extracting(Product::getName)
                .containsExactlyInAnyOrder("노출 보장화 광고", "프리미엄 광고");
    }

    @Test
    @DisplayName("상품이 없으면 빈 리스트를 반환한다")
    void findAll_empty() {
        // given
        productRepository.deleteAll();

        // when
        List<Product> result = productRepository.findAll();

        // then
        assertThat(result).isEmpty();
    }

    @Test
    @DisplayName("ID로 상품을 조회한다")
    void findById() {
        // given
        Product product = Product.builder()
                .name("테스트 상품")
                .description("테스트 설명")
                .build();
        Product saved = productRepository.save(product);

        // when
        Product found = productRepository.findById(saved.getId()).orElse(null);

        // then
        assertThat(found).isNotNull();
        assertThat(found.getId()).isEqualTo(saved.getId());
        assertThat(found.getName()).isEqualTo("테스트 상품");
    }

    @Test
    @DisplayName("존재하지 않는 ID로 조회하면 Optional.empty를 반환한다")
    void findById_notFound() {
        // when
        var result = productRepository.findById(999L);

        // then
        assertThat(result).isEmpty();
    }
}
