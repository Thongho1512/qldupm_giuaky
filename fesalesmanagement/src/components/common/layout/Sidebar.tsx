import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  ShoppingBag, 
  FolderOpen,
  BarChart3 
} from 'lucide-react';
import clsx from 'clsx';

const menuItems = [
  { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/admin/users', icon: Users, label: 'Quản lý người dùng' },
  { path: '/admin/categories', icon: FolderOpen, label: 'Quản lý danh mục' },
  { path: '/admin/products', icon: Package, label: 'Quản lý sản phẩm' },
  { path: '/admin/orders', icon: ShoppingBag, label: 'Quản lý đơn hàng' },
  { path: '/admin/statistics', icon: BarChart3, label: 'Thống kê' },
];

export const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-64 bg-white shadow-lg h-full">
      <div className="p-6">
        <h2 className="text-xl font-bold text-gray-800">Quản trị hệ thống</h2>
      </div>
      
      <nav className="px-4 pb-4">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={clsx(
                'flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 transition-colors',
                isActive
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};