'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Company } from '@/types';
import apiClient from '@/lib/api';
import { API_CONSTANTS } from '@/lib/constants';

interface CompanyAutocompleteProps {
  value?: Company | null;
  onChange: (company: Company | null) => void;
  error?: boolean | string;
  disabled?: boolean;
}

export default function CompanyAutocomplete({
  value,
  onChange,
  error,
  disabled = false,
}: CompanyAutocompleteProps) {
  const [keyword, setKeyword] = useState(value?.name || '');
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(value || null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (value) {
      setKeyword(value.name);
      setSelectedCompany(value);
    } else {
      setSelectedCompany(null);
    }
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchCompanies = useCallback(async (searchKeyword: string) => {
    // 이전 요청 취소
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // 최소 글자 수 확인
    if (!searchKeyword.trim() || searchKeyword.trim().length < API_CONSTANTS.MIN_SEARCH_KEYWORD_LENGTH) {
      setCompanies([]);
      setIsOpen(false);
      setIsLoading(false);
      return;
    }

    // 새로운 AbortController 생성
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    setIsLoading(true);
    setIsOpen(true); // 검색 시작 시 드롭다운 열기
    try {
      // AbortController를 사용하여 요청
      const response = await apiClient.get('/companies', {
        params: { keyword: searchKeyword.trim() },
        signal: abortController.signal,
      });
      
      const results = response.data.data || [];
      setCompanies(results);
      // 검색 결과가 없어도 드롭다운을 열어서 "검색 결과가 없습니다" 메시지 표시
      setIsOpen(true);
    } catch (error: any) {
      // 취소된 요청은 에러로 처리하지 않음
      if (error.name === 'AbortError' || error.name === 'CanceledError' || error.code === 'ERR_CANCELED') {
        return;
      }
      
      // 업체 검색 실패는 조용히 처리 (사용자 경험을 위해)
      console.error('업체 검색 실패:', error);
      setCompanies([]);
      setIsOpen(true); // 에러가 발생해도 드롭다운을 열어서 사용자에게 피드백 제공
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newKeyword = e.target.value;
    setKeyword(newKeyword);
    onChange(null);

    // Debounce: 일정 시간 후에 검색 실행
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      searchCompanies(newKeyword);
    }, API_CONSTANTS.DEBOUNCE_MS);
  };

  // 컴포넌트 언마운트 시 정리
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const handleSelectCompany = (company: Company) => {
    setKeyword(company.name);
    setSelectedCompany(company);
    onChange(company);
    setIsOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <input
        type="text"
        value={keyword}
        onChange={handleInputChange}
        onFocus={() => {
          if (disabled) return;
          // 포커스 시 검색 결과가 있거나, 검색 중이거나, 검색 결과가 없을 때도 드롭다운 표시
          if (companies.length > 0 || isLoading || (keyword.trim().length >= API_CONSTANTS.MIN_SEARCH_KEYWORD_LENGTH && companies.length === 0)) {
            setIsOpen(true);
          }
        }}
        onKeyDown={(e) => {
          if (disabled) return;
          // Escape 키로 드롭다운 닫기
          if (e.key === 'Escape') {
            setIsOpen(false);
          }
          // ArrowDown 키로 첫 번째 항목 포커스
          if (e.key === 'ArrowDown' && companies.length > 0 && isOpen) {
            e.preventDefault();
            const firstButton = wrapperRef.current?.querySelector('button[type="button"]') as HTMLButtonElement;
            firstButton?.focus();
          }
        }}
        placeholder="업체명을 입력하세요"
        disabled={disabled}
        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 text-gray-900 bg-white ${
          disabled ? 'bg-gray-50 cursor-not-allowed' : ''
        } ${
          error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
        }`}
        aria-autocomplete="list"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls="company-autocomplete-list"
        aria-invalid={!!error}
        aria-disabled={disabled}
      />
      {/* 에러 메시지는 FormField에서 표시하므로 여기서는 제거 */}
      {isOpen && (
        <div
          id="company-autocomplete-list"
          role="listbox"
          className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto"
        >
          {isLoading ? (
            <div className="px-4 py-2 text-gray-500" role="status" aria-live="polite">검색 중...</div>
          ) : companies.length === 0 ? (
            <div className="px-4 py-2 text-gray-500 text-center" role="status" aria-live="polite">검색 결과가 없습니다.</div>
          ) : (
            companies.map((company, index) => (
              <button
                key={company.id}
                type="button"
                role="option"
                aria-selected={selectedCompany?.id === company.id}
                onClick={() => handleSelectCompany(company)}
                onKeyDown={(e) => {
                  // Enter 키로 선택
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSelectCompany(company);
                  }
                  // ArrowDown 키로 다음 항목 포커스
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    const buttons = wrapperRef.current?.querySelectorAll('button[role="option"]') as NodeListOf<HTMLButtonElement>;
                    const nextIndex = Math.min(index + 1, buttons.length - 1);
                    buttons[nextIndex]?.focus();
                  }
                  // ArrowUp 키로 이전 항목 포커스
                  if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    const buttons = wrapperRef.current?.querySelectorAll('button[role="option"]') as NodeListOf<HTMLButtonElement>;
                    const prevIndex = Math.max(index - 1, 0);
                    buttons[prevIndex]?.focus();
                  }
                }}
                className="w-full text-left px-4 py-2 hover:bg-gray-100 focus:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <div className="font-medium text-gray-900">{company.name}</div>
                <div className="text-sm text-gray-500">{company.type}</div>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

