/**
 * 숫자를 천단위 콤마가 포함된 문자열로 변환
 */
export function formatCurrency(amount: number): string {
  return amount.toLocaleString('ko-KR');
}

/**
 * 날짜를 YYYY-MM-DD 형식으로 변환
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toISOString().split('T')[0];
}

/**
 * 날짜를 YYYY년 MM월 DD일 형식으로 변환
 */
export function formatDateKorean(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}년 ${month}월 ${day}일`;
}

/**
 * 날짜 범위를 한국어 형식으로 변환
 */
export function formatDateRange(startDate: Date | string, endDate: Date | string): string {
  return `${formatDateKorean(startDate)} ~ ${formatDateKorean(endDate)}`;
}

