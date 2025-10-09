import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Eye } from 'lucide-react';
import { Product } from '@/types/product.types';
import { formatCurrency } from '@/utils/formatCurrency';
import { useCart } from '@/hooks/useCart';
import Button from '@/components/common/Button';
import Badge from '@/components/common/Badge';
import { getProductStatusColor, getProductStatusText } from '@/utils/helpers';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, isInCart } = useCart();
  const [imageError, setImageError] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (product.stock <= 0) {
      toast.error('Sản phẩm đã hết hàng!');
      return;
    }
    
    addToCart(product, 1);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const isOutOfStock = product.stock <= 0 || product.status === 'OUT_OF_STOCK';

  // Xử lý imageUrl
  const getImageUrl = () => {
    if (imageError || !product.imageUrl) {
      return '/placeholder-product.jpg';
    }
    
    // Nếu imageUrl là relative path (bắt đầu với /uploads/)
    if (product.imageUrl.startsWith('/uploads/')) {
      return `http://localhost:8080${product.imageUrl}`;
    }
    
    // Nếu imageUrl đã là full URL
    if (product.imageUrl.startsWith('http')) {
      return product.imageUrl;
    }
    
    // Default case
    return product.imageUrl;
  };

  return (
    <Link
      to={`/products/${product.id}`}
      className="group bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={getImageUrl()}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={handleImageError}
          loading="lazy"
        />
        
        {/* Status Badge */}
        {product.status !== 'ACTIVE' && (
          <div className="absolute top-3 left-3">
            <Badge variant={getProductStatusColor(product.status) as any}>
              {getProductStatusText(product.status)}
            </Badge>
          </div>
        )}

        {/* Quick View */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Eye size={18} />}
            >
              Xem nhanh
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        <p className="text-sm text-gray-500 mb-1">{product.categoryName}</p>

        {/* Name */}
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>

        {/* Price & Stock */}
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xl font-bold text-primary-600">
              {formatCurrency(product.price)}
            </p>
            <p className="text-xs text-gray-500">
              {isOutOfStock ? (
                <span className="text-red-600 font-medium">Hết hàng</span>
              ) : (
                `Còn ${product.stock} sản phẩm`
              )}
            </p>
          </div>
        </div>

        {/* Add to Cart Button */}
        <Button
          fullWidth
          size="sm"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          leftIcon={<ShoppingCart size={18} />}
          variant={isInCart(product.id) ? 'secondary' : 'primary'}
        >
          {isOutOfStock ? 'Hết hàng' : isInCart(product.id) ? 'Đã thêm' : 'Thêm vào giỏ'}
        </Button>
      </div>
    </Link>
  );
};

export default ProductCard;