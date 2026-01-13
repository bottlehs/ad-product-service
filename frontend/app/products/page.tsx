'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { productService } from '@/lib/services/productService';
import { Product } from '@/types';
import ErrorMessage from '@/components/common/ErrorMessage';
import { getUserFriendlyMessage, ApiError } from '@/lib/utils/errorHandler';

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productService.getAllProducts();
        setProducts(data);
        setError(null);
      } catch (error) {
        const apiError = error as ApiError;
        const errorMessage = getUserFriendlyMessage(apiError);
        setError(errorMessage);
        console.error('상품 조회 실패:', apiError);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleSelectProduct = (product: Product) => {
    router.push(`/contracts/new?productId=${product.id}`);
  };

  if (isLoading) {
    return <div className="text-center py-8 text-gray-900">로딩 중...</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">광고 상품 선택</h1>
      {error && (
        <ErrorMessage
          message={error}
          onClose={() => setError(null)}
          className="mb-6"
        />
      )}
      {!error && products.length === 0 && !isLoading && (
        <div className="text-center py-8 text-gray-500">상품이 없습니다.</div>
      )}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => handleSelectProduct(product)}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition cursor-pointer border-2 border-transparent hover:border-blue-500"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h2>
            <p className="text-gray-600">{product.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

