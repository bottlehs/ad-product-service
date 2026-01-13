package com.nol.advertisement.product.controller;

import com.nol.advertisement.common.response.ApiResponse;
import com.nol.advertisement.product.dto.ProductResponse;
import com.nol.advertisement.product.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 상품 컨트롤러
 * 
 * <p>광고 상품 관련 REST API 엔드포인트를 제공합니다.</p>
 * 
 * @author 과제 제출자
 */
@RestController
@RequestMapping("/products")
@RequiredArgsConstructor
public class ProductController {
    private final ProductService productService;

    /**
     * 모든 상품 조회
     * 
     * <p>등록된 모든 광고 상품을 조회합니다.</p>
     * 
     * @return 상품 목록
     */
    @GetMapping
    public ApiResponse<List<ProductResponse>> getAllProducts() {
        List<ProductResponse> products = productService.getAllProducts();
        return ApiResponse.success(products);
    }
}

