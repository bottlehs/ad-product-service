package com.nol.advertisement.company.service;

import com.nol.advertisement.company.dto.CompanyResponse;
import com.nol.advertisement.company.entity.Company;
import com.nol.advertisement.company.repository.CompanyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * 업체 서비스
 * 
 * <p>업체 조회 및 검색 기능을 제공합니다.</p>
 * 
 * @author 과제 제출자
 */
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CompanyService {
    private final CompanyRepository companyRepository;

    /**
     * 업체 검색
     * 
     * <p>키워드로 업체명을 검색합니다. 키워드가 null이거나 비어있으면 빈 리스트를 반환합니다.</p>
     * 
     * @param keyword 검색 키워드 (업체명 일부)
     * @return 검색된 업체 목록
     */
    public List<CompanyResponse> searchCompanies(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return List.of();
        }
        List<Company> companies = companyRepository.findByNameContaining(keyword.trim());
        return companies.stream()
                .map(CompanyResponse::from)
                .collect(Collectors.toList());
    }
}

