import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { addToCart, updateCartItemQuantity, removeFromCart, clearCart } from '@/features/customer/cartSlice';
import { ProductResponse } from '@/types/product.types';

export const useCart = () => {
  const dispatch = useAppDispatch();
  const { items, totalItems, totalPrice } = useAppSelector((state) => state.cart);

  const handleAddToCart = (product: ProductResponse, quantity: number = 1) => {
    dispatch(addToCart({ product, quantity }));
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    dispatch(updateCartItemQuantity({ productId, quantity }));
  };

  const handleRemoveFromCart = (productId: number) => {
    dispatch(removeFromCart(productId));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const getCartItem = (productId: number) => {
    return items.find((item) => item.product.id === productId);
  };

  return {
    items,
    totalItems,
    totalPrice,
    addToCart: handleAddToCart,
    updateQuantity: handleUpdateQuantity,
    removeFromCart: handleRemoveFromCart,
    clearCart: handleClearCart,
    getCartItem,
  };
};