import { useState, useEffect } from 'react';
import { statisticsApi } from '@/api/statisticsApi';
import { StatisticsResponse } from '@/types/statistics.types';
import { Loading } from '@/components/common/Loading';
import { formatCurrency, formatNumber } from '@/utils/formatters';
import { Users, Package, ShoppingBag, DollarSign } from 'lucide-react';

export const DashboardPage = () => {
  const [statistics, setStatistics] = useState<StatisticsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      setIsLoading(true);
      const response = await statisticsApi.getDashboardStatistics();
      setStatistics(response.data);
    } catch (error) {
      console.error('Failed to load statistics:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <Loading fullScreen />;
  }

  if (!statistics) {
    return <div>Không thể tải dữ liệu</div>;
  }

  const cards = [
    {
      title: 'Tổng doanh thu',
      value: formatCurrency(statistics.totalRevenue),
      icon: DollarSign,
      color: 'bg-green-500',
    },
    {
      title: 'Tổng đơn hàng',
      value: formatNumber(statistics.totalOrders),
      icon: ShoppingBag,
      color: 'bg-blue-500',
    },
    {
      title: 'Tổng khách hàng',
      value: formatNumber(statistics.totalCustomers),
      icon: Users,
      color: 'bg-purple-500',
    },
    {
      title: 'Tổng sản phẩm',
      value: formatNumber(statistics.totalProducts),
      icon: Package,
      color: 'bg-orange-500',
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{card.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                </div>
                <div className={`${card.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Order Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Trạng thái đơn hàng</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Chờ xử lý</span>
              <span className="font-semibold text-yellow-600">
                {formatNumber(statistics.pendingOrders)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Đang giao</span>
              <span className="font-semibold text-blue-600">
                {formatNumber(statistics.shippingOrders)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Hoàn thành</span>
              <span className="font-semibold text-green-600">
                {formatNumber(statistics.completedOrders)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Đã hủy</span>
              <span className="font-semibold text-red-600">
                {formatNumber(statistics.cancelledOrders)}
              </span>
            </div>
          </div>
        </div>

        {/* Top Selling Products */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sản phẩm bán chạy</h2>
          <div className="space-y-4">
            {(statistics.topSellingProducts || []).slice(0, 5).map((product, index) => (
              <div key={product.productId} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary-100 text-primary-600 text-sm font-semibold">
                    {index + 1}
                  </span>
                  <span className="text-gray-900">{product.productName}</span>
                </div>
                <span className="text-sm text-gray-600">
                  {formatNumber(product.totalQuantitySold)} đã bán
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};