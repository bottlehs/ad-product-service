'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { contractService } from '@/lib/services/contractService';
import { Contract, ContractStatus, Company } from '@/types';
import CompanyAutocomplete from '@/components/common/CompanyAutocomplete';
import StatusFilter from '@/components/common/StatusFilter';
import ErrorMessage from '@/components/common/ErrorMessage';
import { formatDate, formatCurrency } from '@/lib/utils/format';
import { getUserFriendlyMessage, ApiError } from '@/lib/utils/errorHandler';
import { CONTRACT_CONSTANTS } from '@/lib/constants';
import { companyService } from '@/lib/services/companyService';

export default function ContractListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // URL 파라미터에서 검색 조건 읽기
  const companyIdParam = searchParams.get('companyId');
  const statusesParam = searchParams.get('statuses');
  const startDateParam = searchParams.get('startDate');
  const endDateParam = searchParams.get('endDate');
  const pageParam = searchParams.get('page');
  
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [selectedStatuses, setSelectedStatuses] = useState<ContractStatus[]>(() => {
    if (statusesParam) {
      return statusesParam.split(',').map(s => s.trim().toUpperCase() as ContractStatus);
    }
    return [
      ContractStatus.BEFORE_START,
      ContractStatus.IN_PROGRESS,
      ContractStatus.CANCELLED,
      ContractStatus.ENDED,
    ];
  });
  const [startDate, setStartDate] = useState(() => startDateParam || formatDate(new Date()));
  const [endDate, setEndDate] = useState(() => 
    endDateParam || formatDate(new Date(Date.now() + CONTRACT_CONSTANTS.MIN_PERIOD_DAYS * 24 * 60 * 60 * 1000))
  );
  const [currentPage, setCurrentPage] = useState(() => pageParam ? parseInt(pageParam, 10) : 0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  
  // URL 파라미터에서 업체 정보 로드
  useEffect(() => {
    const loadCompany = async () => {
      if (companyIdParam) {
        try {
          const companies = await companyService.searchCompanies('');
          const company = companies.find(c => c.id === Number(companyIdParam));
          if (company) {
            setSelectedCompany(company);
          }
        } catch (error) {
          console.error('업체 정보 로드 실패:', error);
        }
      }
    };
    loadCompany();
  }, [companyIdParam]);

  // 초기 로드 시 검색 실행 (URL 파라미터가 있으면 복원, 없으면 기본값으로 검색)
  useEffect(() => {
    searchContracts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 초기 로드 시에만 실행

  useEffect(() => {
    // 페이지 변경 시 검색 실행
    searchContracts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  const searchContracts = async () => {
    setIsLoading(true);
    try {
      const response = await contractService.getContracts({
        companyId: selectedCompany?.id,
        statuses: selectedStatuses.length > 0 ? selectedStatuses : [],
        startDate: startDate,
        endDate: endDate,
        page: currentPage,
        size: CONTRACT_CONSTANTS.PAGE_SIZE,
      });
      setContracts(response.content);
      setTotalPages(response.totalPages);
      setTotalElements(response.totalElements);
      setError(null); // 성공 시 에러 초기화
    } catch (error) {
      const apiError = error as ApiError;
      const errorMessage = getUserFriendlyMessage(apiError);
      setError(errorMessage);
      console.error('계약 목록 조회 실패:', apiError);
      setContracts([]); // 에러 시 목록 초기화
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = () => {
    setCurrentPage(0);
    
    // 검색 조건을 URL 파라미터로 업데이트
    const params = new URLSearchParams();
    if (selectedCompany) {
      params.set('companyId', selectedCompany.id.toString());
    }
    if (selectedStatuses.length > 0) {
      params.set('statuses', selectedStatuses.join(','));
    }
    if (startDate) {
      params.set('startDate', startDate);
    }
    if (endDate) {
      params.set('endDate', endDate);
    }
    params.set('page', '0');
    
    // URL 업데이트 (페이지 리로드 없이)
    router.push(`/contracts/list?${params.toString()}`, { scroll: false });
    
    searchContracts();
  };

  const handleContractClick = (contractId: number) => {
    // 검색 조건을 URL 파라미터로 전달하여 뒤로가기 시 유지
    const params = new URLSearchParams();
    params.set('from', 'list');
    if (selectedCompany) {
      params.set('companyId', selectedCompany.id.toString());
    }
    if (selectedStatuses.length > 0) {
      params.set('statuses', selectedStatuses.join(','));
    }
    if (startDate) {
      params.set('startDate', startDate);
    }
    if (endDate) {
      params.set('endDate', endDate);
    }
    params.set('page', currentPage.toString());
    
    router.push(`/contracts/${contractId}?${params.toString()}`);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">광고 현황 조회</h1>

      {/* 검색 조건 */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">업체명</label>
            <CompanyAutocomplete
              value={selectedCompany}
              onChange={setSelectedCompany}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">계약상태</label>
            <StatusFilter
              selectedStatuses={selectedStatuses}
              onChange={setSelectedStatuses}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">계약시작일</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">계약종료일</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              min={startDate}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white"
            />
          </div>
        </div>

        <button
          onClick={handleSearch}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          검색
        </button>
      </div>

      {/* 계약 목록 */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {error && (
          <div className="p-4">
            <ErrorMessage message={error} onClose={() => setError(null)} />
          </div>
        )}
        {isLoading ? (
          <div className="text-center py-8 text-gray-900">로딩 중...</div>
        ) : error ? (
          <div className="text-center py-8 text-gray-500">에러가 발생했습니다.</div>
        ) : contracts.length === 0 ? (
          <div className="text-center py-8 text-gray-500">조회된 계약이 없습니다.</div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      계약일
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      계약번호
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      업체
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      상품명
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      계약 시작일
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      계약 종료일
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      계약 금액
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      계약 상태
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {contracts.map((contract) => (
                    <tr
                      key={contract.id}
                      onClick={() => handleContractClick(contract.id)}
                      className="hover:bg-gray-50 cursor-pointer"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatDate(contract.createdAt)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {contract.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {contract.companyName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {contract.productName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatDate(contract.startDate)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatDate(contract.endDate)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatCurrency(contract.amount)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {contract.statusDisplay}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="bg-gray-50 px-6 py-4 flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  총 {totalElements}건 중 {currentPage * CONTRACT_CONSTANTS.PAGE_SIZE + 1}-
                  {Math.min((currentPage + 1) * CONTRACT_CONSTANTS.PAGE_SIZE, totalElements)}건 표시
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                    disabled={currentPage === 0}
                    className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                  >
                    Previous
                  </button>
                  <span className="px-4 py-2 text-gray-900">
                    {currentPage + 1} / {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                    disabled={currentPage >= totalPages - 1}
                    className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

