export interface StatisticsResponse {
  totalUsers?: number;
  totalCustomers?: number;
  totalProducts?: number;
  totalOrders?: number;
  pendingOrders?: number;
  shippingOrders?: number;
  completedOrders?: number;
  cancelledOrders?: number;
  totalRevenue?: number;
  topSellingProducts?: Array<{
    productId: number;
    productName: string;
    totalQuantitySold: number;
  }>;
}
