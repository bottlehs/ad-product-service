'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { href: '/products', label: '광고 계약' }, // 사이드 네비게이션의 '광고 계약'은 상품 선택 페이지로 이동
    { href: '/contracts/list', label: '광고 현황 조회' },
  ];

  // "광고 계약" 메뉴 선택 상태: /products 또는 /contracts/new일 때 선택됨
  const isContractMenuActive = pathname === '/products' || pathname.startsWith('/contracts/new');

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* 사이드 네비게이션 */}
      <aside className="w-64 bg-white shadow-sm border-r min-h-screen">
        <div className="p-6">
          <Link href="/" className="block mb-8">
            <h1 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition cursor-pointer">광고 센터</h1>
          </Link>
          <nav className="space-y-2">
            {navItems.map((item) => {
              // "광고 계약" 메뉴 선택 로직: /products 또는 /contracts/new일 때 선택됨
              let isActive = false;
              if (item.href === '/products') {
                isActive = isContractMenuActive; // /products 또는 /contracts/new일 때 선택
              } else if (item.href === '/contracts/list') {
                // /contracts/list 또는 /contracts/{id}일 때 선택 (계약 상세도 조회에서 진입한 경우)
                isActive = pathname.startsWith('/contracts/list') || /^\/contracts\/\d+$/.test(pathname);
              } else {
                isActive = pathname === item.href;
              }
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-4 py-2 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* 메인 콘텐츠 영역 */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
