import type { Metadata } from 'next';
import './globals.css';
import Layout from '@/components/common/Layout';

export const metadata: Metadata = {
  title: '광고 상품 구매 서비스',
  description: '광고 상품 선택, 계약, 조회 서비스',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
