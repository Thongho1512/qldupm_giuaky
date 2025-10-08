import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { ProductResponse } from '@/types/product.types';
import { formatCurrency, getImageUrl } from '@/utils/formatters';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/common/Button';

interface ProductCardProps {
  product: ProductResponse;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <Link
      to={`/products/${product.id}`}
      className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden bg-gray-200">
        <img
          src={getImageUrl(product.imageUrl)}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            e.currentTarget.src = '/placeholder-image.png';
          }}
        />
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white text-lg font-semibold">Hết hàng</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>
        
        <p className="text-sm text-gray-500 mb-3">{product.categoryName}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary-600">
            {formatCurrency(product.price)}
          </span>
          
          {product.stock > 0 && (
            <Button
              size="sm"
              onClick={handleAddToCart}
              className="flex items-center space-x-1"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Thêm</span>
            </Button>
          )}
        </div>
        
        <p className="text-xs text-gray-500 mt-2">
          Còn lại: {product.stock} sản phẩm
        </p>
      </div>
    </Link>
  );
};