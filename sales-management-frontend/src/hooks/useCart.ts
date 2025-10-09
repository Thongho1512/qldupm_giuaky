import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/store';
import { addToCart, removeFromCart, updateQuantity, clearCart } from '@/features/cart/cartSlice';
import { Product } from '@/types/product.types';

/**
 * Custom hook for accessing cart state and actions
 * @returns Cart state and helper functions
 */
export const useCart = () => {
  const dispatch = useDispatch();
  const { items, totalItems, totalPrice } = useSelector(
    (state: RootState) => state.cart
  );

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    dispatch(addToCart({ product, quantity }));
  };

  const handleRemoveFromCart = (productId: number) => {
    dispatch(removeFromCart(productId));
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    dispatch(updateQuantity({ productId, quantity }));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const isInCart = (productId: number): boolean => {
    return items.some(item => item.product.id === productId);
  };

  const getCartItemQuantity = (productId: number): number => {
    const item = items.find(item => item.product.id === productId);
    return item?.quantity || 0;
  };

  return {
    items,
    totalItems,
    totalPrice,
    addToCart: handleAddToCart,
    removeFromCart: handleRemoveFromCart,
    updateQuantity: handleUpdateQuantity,
    clearCart: handleClearCart,
    isInCart,
    getCartItemQuantity,
  };
};