import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { RootState, AppDispatch } from '@/store/store';
import { fetchActiveProducts } from '@/features/product/productSlice';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/product/ProductCard';
import ProductFilter from '@/components/product/ProductFilter';
import Pagination from '@/components/common/Pagination';
import EmptyState from '@/components/common/EmptyState';
import Button from '@/components/common/Button';
import { ProductCardSkeleton } from '@/components/common/Loading';
import { DEFAULT_PAGE_SIZE } from '@/utils/constants';

const ProductListPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, isLoading, totalPages, currentPage, totalElements } = useSelector(
    (state: RootState) => state.product
  );

  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [filters, setFilters] = useState({
    page: 0,
    size: DEFAULT_PAGE_SIZE,
    sortBy: 'createdAt',
    sortDir: 'DESC' as 'ASC' | 'DESC',
    keyword: searchParams.get('search') || '',
    categoryId: searchParams.get('category') ? Number(searchParams.get('category')) : undefined,
  });

  useEffect(() => {
    dispatch(fetchActiveProducts(filters));
  }, [dispatch, filters]);

  useEffect(() => {
    const search = searchParams.get('search');
    const category = searchParams.get('category');
    
    setFilters(prev => ({
      ...prev,
      keyword: search || '',
      categoryId: category ? Number(category) : undefined,
      page: 0,
    }));
  }, [searchParams]);

  const handleFilterChange = (newFilters: any) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters,
      page: 0,
    }));
    setShowMobileFilter(false);
  };

  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-gray-50">
        <div className="container-custom py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {filters.keyword ? `Kết quả tìm kiếm: "${filters.keyword}"` : 'Tất cả sản phẩm'}
            </h1>
            <p className="text-gray-600">
              Tìm thấy {totalElements} sản phẩm
            </p>
          </div>

          <div className="flex gap-8">
            {/* Sidebar Filter - Desktop */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24">
                <ProductFilter onFilterChange={handleFilterChange} />
              </div>
            </aside>

            {/* Mobile Filter Button */}
            <div className="lg:hidden fixed bottom-6 right-6 z-30">
              <Button
                onClick={() => setShowMobileFilter(true)}
                leftIcon={<SlidersHorizontal size={20} />}
                className="shadow-lg"
              >
                Bộ lọc
              </Button>
            </div>

            {/* Mobile Filter Modal */}
            {showMobileFilter && (
              <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40">
                <div className="absolute inset-y-0 right-0 w-full max-w-sm bg-white overflow-y-auto">
                  <ProductFilter
                    onFilterChange={handleFilterChange}
                    isMobile
                    onClose={() => setShowMobileFilter(false)}
                  />
                </div>
              </div>
            )}

            {/* Products Grid */}
            <div className="flex-1">
              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <ProductCardSkeleton key={i} />
                  ))}
                </div>
              ) : products.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={handlePageChange}
                    />
                  )}
                </>
              ) : (
                <EmptyState
                  icon="product"
                  title="Không tìm thấy sản phẩm"
                  description="Thử thay đổi bộ lọc hoặc tìm kiếm với từ khóa khác"
                />
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductListPage;