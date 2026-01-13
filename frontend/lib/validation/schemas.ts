/**
 * 폼 검증 스키마 (한글 에러 메시지)
 */
import * as z from 'zod';

/**
 * 계약 생성 스키마
 */
export const contractSchema = z.object({
  companyId: z
    .number({
      required_error: '업체를 선택해주세요',
      invalid_type_error: '업체를 선택해주세요',
    })
    .refine((val) => val !== undefined && val !== null && val > 0, {
      message: '업체를 선택해주세요',
    }),
  
  productId: z
    .number({
      required_error: '상품을 선택해주세요',
      invalid_type_error: '상품을 선택해주세요',
    })
    .min(1, '상품을 선택해주세요'),
  
  startDate: z
    .string({
      required_error: '계약 시작일을 선택해주세요',
    })
    .min(1, '계약 시작일을 선택해주세요'),
  
  endDate: z
    .string({
      required_error: '계약 종료일을 선택해주세요',
    })
    .min(1, '계약 종료일을 선택해주세요'),
  
  amount: z
    .string({
      required_error: '계약 금액을 입력해주세요',
    })
    .min(1, '계약 금액을 입력해주세요')
    .refine(
      (val) => {
        // 콤마 제거 후 숫자로 변환
        const num = Number(val.replace(/,/g, ''));
        return !isNaN(num) && num > 0;
      },
      {
        message: '계약 금액은 0보다 큰 숫자여야 합니다',
      }
    )
    .refine(
      (val) => {
        const num = Number(val.replace(/,/g, ''));
        return num >= 10000;
      },
      {
        message: '계약 금액은 최소 10,000원 이상이어야 합니다',
      }
    )
    .refine(
      (val) => {
        const num = Number(val.replace(/,/g, ''));
        return num <= 1000000;
      },
      {
        message: '계약 금액은 최대 1,000,000원 이하여야 합니다',
      }
    ),
});

export type ContractFormData = z.infer<typeof contractSchema>;
