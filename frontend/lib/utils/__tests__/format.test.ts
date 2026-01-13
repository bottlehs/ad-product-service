import { formatCurrency, formatDate, formatDateKorean, formatDateRange } from '../format';

describe('format', () => {
  describe('formatCurrency', () => {
    it('숫자를 천단위 콤마가 포함된 문자열로 변환한다', () => {
      expect(formatCurrency(1000)).toBe('1,000');
      expect(formatCurrency(1000000)).toBe('1,000,000');
      expect(formatCurrency(123456789)).toBe('123,456,789');
    });

    it('0을 정상적으로 처리한다', () => {
      expect(formatCurrency(0)).toBe('0');
    });

    it('음수를 정상적으로 처리한다', () => {
      expect(formatCurrency(-1000)).toBe('-1,000');
    });
  });

  describe('formatDate', () => {
    it('Date 객체를 YYYY-MM-DD 형식으로 변환한다', () => {
      const date = new Date('2025-01-13T10:00:00');
      expect(formatDate(date)).toBe('2025-01-13');
    });

    it('문자열을 YYYY-MM-DD 형식으로 변환한다', () => {
      expect(formatDate('2025-01-13T10:00:00')).toBe('2025-01-13');
    });
  });

  describe('formatDateKorean', () => {
    it('Date 객체를 YYYY년 MM월 DD일 형식으로 변환한다', () => {
      const date = new Date('2025-01-13T10:00:00');
      expect(formatDateKorean(date)).toBe('2025년 01월 13일');
    });

    it('문자열을 YYYY년 MM월 DD일 형식으로 변환한다', () => {
      expect(formatDateKorean('2025-01-13T10:00:00')).toBe('2025년 01월 13일');
    });

    it('한 자리 월/일을 두 자리로 포맷팅한다', () => {
      const date = new Date('2025-1-5T10:00:00');
      expect(formatDateKorean(date)).toBe('2025년 01월 05일');
    });
  });

  describe('formatDateRange', () => {
    it('날짜 범위를 한국어 형식으로 변환한다', () => {
      const startDate = new Date('2025-01-13T10:00:00');
      const endDate = new Date('2025-02-10T10:00:00');
      expect(formatDateRange(startDate, endDate)).toBe('2025년 01월 13일 ~ 2025년 02월 10일');
    });

    it('문자열 날짜를 정상적으로 처리한다', () => {
      expect(formatDateRange('2025-01-13', '2025-02-10')).toBe('2025년 01월 13일 ~ 2025년 02월 10일');
    });
  });
});
