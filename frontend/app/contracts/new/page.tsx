'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contractService } from '@/lib/services/contractService';
import { productService } from '@/lib/services/productService';
import { Product, Company, ContractCreateRequest } from '@/types';
import CompanyAutocomplete from '@/components/common/CompanyAutocomplete';
import Alert from '@/components/common/ErrorMessage';
import FormField from '@/components/common/FormField';
import Input from '@/components/common/Input';
import AmountInput from '@/components/common/AmountInput';
import DateInput from '@/components/common/DateInput';
import Button from '@/components/common/Button';
import { formatDate, formatDateKorean } from '@/lib/utils/format';
import { getUserFriendlyMessage, ApiError } from '@/lib/utils/errorHandler';
import { contractSchema, ContractFormData } from '@/lib/validation/schemas';
import { validateDateRange } from '@/lib/validation/utils';
import { CONTRACT_CONSTANTS } from '@/lib/constants';

export default function NewContractPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const productIdParam = searchParams.get('productId');

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [createdContract, setCreatedContract] = useState<{ id: number; productName: string; startDate: string } | null>(null);
  const [redirectTimeout, setRedirectTimeout] = useState<NodeJS.Timeout | null>(null);

  // productIdParam이 없으면 즉시 리다이렉트 (페이지 렌더링 전에 처리)
  useEffect(() => {
    if (!productIdParam) {
      setIsRedirecting(true);
      router.replace('/products');
      return;
    }
  }, [productIdParam, router]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    setError: setFieldError,
    clearErrors,
    formState: { errors },
  } = useForm<ContractFormData>({
    resolver: zodResolver(contractSchema),
    defaultValues: {
      companyId: 0, // 초기값을 0으로 설정하여 검증 트리거
      productId: productIdParam ? Number(productIdParam) : undefined,
      startDate: formatDate(new Date()),
      endDate: formatDate(new Date(Date.now() + CONTRACT_CONSTANTS.MIN_PERIOD_DAYS * 24 * 60 * 60 * 1000)),
      amount: '', // 계약 금액 초기값
    },
    mode: 'onBlur', // blur 시 검증
  });

  const startDate = watch('startDate');

  useEffect(() => {
    // productIdParam이 없으면 처리하지 않음 (이미 리다이렉트됨)
    if (!productIdParam) {
      return;
    }

    // 과제 요구사항: 상품 선택 페이지에서 상품을 선택한 후 계약 페이지로 이동
    // 따라서 productIdParam이 필수이며, 해당 상품을 표시만 함 (선택 불가)
    const fetchProduct = async () => {
      try {
        const products = await productService.getAllProducts();
        const foundProduct = products.find((p) => p.id === Number(productIdParam));
        if (foundProduct) {
          setProduct(foundProduct);
          setValue('productId', foundProduct.id);
        } else {
          setError('선택한 상품을 찾을 수 없습니다.');
        }
      } catch (error) {
        console.error('상품 조회 실패:', error);
        setError('상품 정보를 불러오는데 실패했습니다.');
      }
    };
    fetchProduct();
  }, [productIdParam, setValue]);

  useEffect(() => {
    if (startDate) {
      const start = new Date(startDate);
      const minEndDate = new Date(start);
      minEndDate.setDate(minEndDate.getDate() + CONTRACT_CONSTANTS.MIN_PERIOD_DAYS);
      setValue('endDate', formatDate(minEndDate));
    }
  }, [startDate, setValue]);

  // 컴포넌트 언마운트 시 timeout 정리
  useEffect(() => {
    return () => {
      if (redirectTimeout) {
        clearTimeout(redirectTimeout);
      }
    };
  }, [redirectTimeout]);

  const onSubmit = async (data: ContractFormData) => {
    // 클라이언트 사이드 검증: 업체 선택 확인 (React Hook Form 검증 후 추가 확인)
    if (!selectedCompany || !data.companyId || data.companyId === 0) {
      setFieldError('companyId', {
        type: 'manual',
        message: '업체를 선택해주세요',
      });
      return;
    }

    // 클라이언트 사이드 검증: 날짜 범위 확인
    const dateValidation = validateDateRange(data.startDate, data.endDate);
    if (!dateValidation.isValid) {
      setError(dateValidation.message || '계약 기간을 확인해주세요.');
      return;
    }

    setIsSubmitting(true);
    setError(null); // 에러 초기화
    setSuccessMessage(null);
    setCreatedContract(null);

    try {
      // 콤마 제거 후 숫자로 변환
      const amountValue = data.amount.replace(/,/g, '');
      const request: ContractCreateRequest = {
        companyId: selectedCompany.id,
        productId: data.productId,
        startDate: data.startDate,
        endDate: data.endDate,
        amount: Number(amountValue),
      };

      const contract = await contractService.createContract(request);
      
      // 성공 메시지 설정
      setCreatedContract({
        id: contract.id,
        productName: contract.productName,
        startDate: contract.startDate,
      });
      setSuccessMessage(`${contract.productName}으로 계약 생성에 성공했습니다.\n${formatDateKorean(contract.startDate)} 부터 광고 집행될 예정입니다.`);
      
      // 2초 후 상세 페이지로 이동
      const timeout = setTimeout(() => {
        router.push(`/contracts/${contract.id}?from=contract`);
      }, 2000);
      setRedirectTimeout(timeout);
    } catch (error) {
      const apiError = error as ApiError;
      const errorMessage = getUserFriendlyMessage(apiError);
      setError(errorMessage);
      console.error('계약 생성 실패:', apiError);
      setIsSubmitting(false);
    }
  };

  const handleCompanyChange = (company: Company | null) => {
    setSelectedCompany(company);
    if (company) {
      setValue('companyId', company.id, { 
        shouldValidate: true,
        shouldDirty: true,
        shouldTouch: true,
      });
      clearErrors('companyId');
    } else {
      // 업체 선택 해제 시
      setValue('companyId', 0, { 
        shouldValidate: true,
        shouldDirty: true,
        shouldTouch: true,
      });
    }
  };

  // productIdParam이 없으면 리다이렉트 중이므로 로딩 상태 표시
  if (isRedirecting || !productIdParam) {
    return <div className="text-center py-8 text-gray-900">상품 선택 페이지로 이동 중...</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">광고 계약</h1>
      {successMessage && (
        <Alert
          variant="success"
          message={
            <div className="whitespace-pre-line">
              {successMessage}
            </div>
          }
          className="mb-4"
        />
      )}
      {error && (
        <Alert
          variant="danger"
          message={error}
          dismissible
          onClose={() => setError(null)}
          className="mb-4"
        />
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          label="업체"
          htmlFor="companyId"
          required
          error={errors.companyId?.message}
        >
          <CompanyAutocomplete
            value={selectedCompany}
            onChange={handleCompanyChange}
            error={!!errors.companyId}
            disabled={isSubmitting || !!successMessage}
          />
          {/* Hidden input for React Hook Form */}
          <input
            type="hidden"
            {...register('companyId')}
          />
        </FormField>

        <FormField label="상품">
          <Input
            type="text"
            value={product?.name || ''}
            disabled
            className="bg-gray-50"
            readOnly
          />
          {/* Hidden input for React Hook Form */}
          <input
            type="hidden"
            {...register('productId', {
              valueAsNumber: true,
            })}
          />
        </FormField>

        <FormField
          label="계약 시작일"
          required
          error={errors.startDate?.message}
        >
          <DateInput
            {...register('startDate')}
            minDate={new Date()}
            error={!!errors.startDate}
            disabled={isSubmitting || !!successMessage}
          />
        </FormField>

        <FormField
          label="계약 종료일"
          required
          error={errors.endDate?.message}
          helperText={
            startDate
              ? `계약 종료일은 계약 시작일로부터 최소 ${CONTRACT_CONSTANTS.MIN_PERIOD_DAYS}일 이후여야 합니다.`
              : undefined
          }
        >
          <DateInput
            {...register('endDate')}
            minDate={
              startDate
                ? new Date(new Date(startDate).getTime() + CONTRACT_CONSTANTS.MIN_PERIOD_DAYS * 24 * 60 * 60 * 1000)
                : undefined
            }
            error={!!errors.endDate}
            disabled={isSubmitting || !!successMessage}
          />
        </FormField>

        <FormField
          label="계약 금액"
          required
          error={errors.amount?.message}
          helperText={`계약 금액은 ${CONTRACT_CONSTANTS.MIN_AMOUNT.toLocaleString('ko-KR')}원 이상 ${CONTRACT_CONSTANTS.MAX_AMOUNT.toLocaleString('ko-KR')}원 이하여야 합니다.`}
        >
          <AmountInput
            value={watch('amount')}
            onChange={(value) => setValue('amount', value, { shouldValidate: true })}
            placeholder="계약 금액 입력"
            isInvalid={!!errors.amount}
            disabled={isSubmitting}
            aria-describedby={errors.amount ? 'amount-error' : 'amount-help'}
          />
        </FormField>

        <div className="flex gap-4">
          <Button
            type="submit"
            variant="primary"
            loading={isSubmitting || !!successMessage}
            disabled={isSubmitting || !!successMessage}
            className="flex-1"
          >
            계약
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => router.back()}
          >
            취소
          </Button>
        </div>
      </form>
    </div>
  );
}

