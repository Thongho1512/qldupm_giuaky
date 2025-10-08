import { useState } from 'react';
import { ProductResponse } from '@/types/product.types';
import { Button } from '@/components/common/Button';
import { formatCurrency, getImageUrl } from '@/utils/formatters';
import { ShoppingCart, Plus, Minus } from 'lucide-react';

interface ProductDetailProps {
  product: ProductResponse;
  onAddToCart: (quantity: number) => void;
  onBuyNow: (quantity: number) => void;
}

export const ProductDetail = ({ product, onAddToCart, onBuyNow }: ProductDetailProps) => {
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Product Image */}
      <div className="flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden">
        <img
          src={getImageUrl(product.imageUrl)}
          alt={product.name}
          className="w-full h-auto max-h-[500px] object-contain"
          onError={(e) => {
            e.currentTarget.src = '/placeholder-image.png';
          }}
        />
      </div>

      {/* Product Info */}
      <div className="flex flex-col">
        <div className="mb-4">
          <span className="inline-block px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-medium">
            {product.categoryName}
          </span>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

        <div className="mb-6">
          <span className="text-4xl font-bold text-primary-600">
            {formatCurrency(product.price)}
          </span>
        </div>

        <div className="mb-6">
          <p className="text-gray-700 whitespace-pre-wrap">{product.description}</p>
        </div>

        <div className="mb-6">
          <div className="flex items-center space-x-2">
            <span className="text-gray-700 font-medium">Tình trạng:</span>
            {product.stock > 0 ? (
              <span className="text-green-600 font-semibold">
                Còn {product.stock} sản phẩm
              </span>
            ) : (
              <span className="text-red-600 font-semibold">Hết hàng</span>
            )}
          </div>
        </div>

        {product.stock > 0 && (
          <>
            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Số lượng:</label>
              <div className="flex items-center space-x-4">
                <button
                  onClick={handleDecrement}
                  className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100"
                  disabled={quantity <= 1}
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={handleIncrement}
                  className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100"
                  disabled={quantity >= product.stock}
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="outline"
                className="flex-1 flex items-center justify-center space-x-2"
                onClick={() => onAddToCart(quantity)}
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Thêm vào giỏ</span>
              </Button>
              <Button className="flex-1" onClick={() => onBuyNow(quantity)}>
                Mua ngay
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};