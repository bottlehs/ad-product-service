'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { contractService } from '@/lib/services/contractService';
import { Contract, ContractStatus } from '@/types';
import ErrorMessage from '@/components/common/ErrorMessage';
import { formatDateKorean, formatCurrency, formatDateRange } from '@/lib/utils/format';
import { getUserFriendlyMessage, ApiError } from '@/lib/utils/errorHandler';

export default function ContractDetailPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const contractId = Number(params.id);
  const from = searchParams.get('from'); // 'list' 또는 'contract'

  const [contract, setContract] = useState<Contract | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContract = async () => {
      try {
        const data = await contractService.getContract(contractId);
        setContract(data);
        setError(null);
      } catch (error) {
        const apiError = error as ApiError;
        const errorMessage = getUserFriendlyMessage(apiError);
        setError(errorMessage);
        console.error('계약 조회 실패:', apiError);
      } finally {
        setIsLoading(false);
      }
    };

    if (contractId) {
      fetchContract();
    }
  }, [contractId, router]);

  const handleBack = () => {
    // 요구사항에 따른 뒤로가기 동작
    if (from === 'list') {
      // '광고 현황 조회'에서 진입 시 → 광고 현황 조회 페이지로 이동 (검색 조건 유지)
      const params = new URLSearchParams();
      const companyId = searchParams.get('companyId');
      const statuses = searchParams.get('statuses');
      const startDateParam = searchParams.get('startDate');
      const endDateParam = searchParams.get('endDate');
      const page = searchParams.get('page');
      
      if (companyId) params.set('companyId', companyId);
      if (statuses) params.set('statuses', statuses);
      if (startDateParam) params.set('startDate', startDateParam);
      if (endDateParam) params.set('endDate', endDateParam);
      if (page) params.set('page', page);
      
      const queryString = params.toString();
      router.push(`/contracts/list${queryString ? `?${queryString}` : ''}`);
    } else if (from === 'contract') {
      // '광고 계약'에서 진입 시 → 광고 상품 선택 화면으로 이동
      router.push('/products');
    } else {
      // 진입 경로가 명확하지 않으면 브라우저 히스토리 사용
      router.back();
    }
  };

  if (isLoading) {
    return <div className="text-center py-8 text-gray-900">로딩 중...</div>;
  }

  if (error || !contract) {
    return (
      <div>
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
          >
            뒤로가기
          </button>
        </div>
        {error && <ErrorMessage message={error} />}
        {!error && <div className="text-center py-8 text-gray-900">계약을 찾을 수 없습니다.</div>}
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">광고 계약 상세</h1>
        <button
          onClick={handleBack}
          className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
        >
          뒤로가기
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <table className="w-full">
          <tbody className="divide-y divide-gray-200">
            <tr>
              <td className="py-3 px-4 font-medium text-gray-700 w-1/4">계약번호</td>
              <td className="py-3 px-4 text-gray-900">{contract.id}</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-gray-700">업체</td>
              <td className="py-3 px-4 text-gray-900">{contract.companyName}</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-gray-700">상품명</td>
              <td className="py-3 px-4 text-gray-900">{contract.productName}</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-gray-700">계약 기간</td>
              <td className="py-3 px-4 text-gray-900">
                {formatDateRange(contract.startDate, contract.endDate)}
              </td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-gray-700">계약 금액</td>
              <td className="py-3 px-4 text-gray-900">{formatCurrency(contract.amount)}원</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-gray-700">계약 상태</td>
              <td className="py-3 px-4 text-gray-900">{contract.statusDisplay}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

