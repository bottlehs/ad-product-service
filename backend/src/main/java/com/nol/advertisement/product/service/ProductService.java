package com.nol.advertisement.product.service;

import com.nol.advertisement.product.dto.ProductResponse;
import com.nol.advertisement.product.entity.Product;
import com.nol.advertisement.product.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * 상품 서비스
 * 
 * <p>광고 상품 조회 기능을 제공합니다.</p>
 * 
 * @author 과제 제출자
 */
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProductService {
    private final ProductRepository productRepository;

    /**
     * 모든 상품 조회
     * 
     * <p>등록된 모든 광고 상품을 조회합니다.</p>
     * 
     * @return 상품 목록
     */
    public List<ProductResponse> getAllProducts() {
        List<Product> products = productRepository.findAll();
        return products.stream()
                .map(ProductResponse::from)
                .collect(Collectors.toList());
    }
}

