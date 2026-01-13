package com.nol.advertisement.company.controller;

import com.nol.advertisement.common.response.ApiResponse;
import com.nol.advertisement.company.dto.CompanyResponse;
import com.nol.advertisement.company.service.CompanyService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 업체 컨트롤러
 * 
 * <p>업체 관련 REST API 엔드포인트를 제공합니다.</p>
 * 
 * @author 과제 제출자
 */
@RestController
@RequestMapping("/companies")
@RequiredArgsConstructor
public class CompanyController {
    private final CompanyService companyService;

    /**
     * 업체 검색
     * 
     * <p>키워드로 업체명을 검색합니다. 자동완성 기능에 사용됩니다.</p>
     * 
     * @param keyword 검색 키워드 (업체명 일부, 선택)
     * @return 검색된 업체 목록
     */
    @GetMapping
    public ApiResponse<List<CompanyResponse>> searchCompanies(@RequestParam(required = false) String keyword) {
        List<CompanyResponse> companies = companyService.searchCompanies(keyword);
        return ApiResponse.success(companies);
    }
}

