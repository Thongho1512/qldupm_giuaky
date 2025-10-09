import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartState, CartItem } from '@/types/cart.types';
import { Product } from '@/types/product.types';
import { STORAGE_KEYS } from '@/utils/constants';
import toast from 'react-hot-toast';

// Load cart from localStorage
const loadCartFromStorage = (): CartItem[] => {
  try {
    const cart = localStorage.getItem(STORAGE_KEYS.CART);
    return cart ? JSON.parse(cart) : [];
  } catch (error) {
    console.error('Error loading cart from storage:', error);
    return [];
  }
};

// Save cart to localStorage
const saveCartToStorage = (items: CartItem[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(items));
  } catch (error) {
    console.error('Error saving cart to storage:', error);
  }
};

// Calculate total price
const calculateTotalPrice = (items: CartItem[]): number => {
  return items.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);
};

// Calculate total items
const calculateTotalItems = (items: CartItem[]): number => {
  return items.reduce((total, item) => total + item.quantity, 0);
};

// Initial state
const initialItems = loadCartFromStorage();
const initialState: CartState = {
  items: initialItems,
  totalItems: calculateTotalItems(initialItems),
  totalPrice: calculateTotalPrice(initialItems),
};

// Slice
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ product: Product; quantity: number }>) => {
      const { product, quantity } = action.payload;
      
      // Check if product already in cart
      const existingItem = state.items.find(item => item.product.id === product.id);
      
      if (existingItem) {
        // Update quantity
        const newQuantity = existingItem.quantity + quantity;
        
        // Check stock
        if (newQuantity > product.stock) {
          toast.error(`Chỉ còn ${product.stock} sản phẩm trong kho!`);
          return;
        }
        
        existingItem.quantity = newQuantity;
        toast.success('Đã cập nhật số lượng sản phẩm trong giỏ hàng!');
      } else {
        // Check stock
        if (quantity > product.stock) {
          toast.error(`Chỉ còn ${product.stock} sản phẩm trong kho!`);
          return;
        }
        
        // Add new item
        state.items.push({ product, quantity });
        toast.success('Đã thêm sản phẩm vào giỏ hàng!');
      }
      
      // Recalculate totals
      state.totalPrice = calculateTotalPrice(state.items);
      state.totalItems = calculateTotalItems(state.items);
      
      // Save to localStorage
      saveCartToStorage(state.items);
    },
    
    removeFromCart: (state, action: PayloadAction<number>) => {
      const productId = action.payload;
      state.items = state.items.filter(item => item.product.id !== productId);
      
      // Recalculate totals
      state.totalPrice = calculateTotalPrice(state.items);
      state.totalItems = calculateTotalItems(state.items);
      
      // Save to localStorage
      saveCartToStorage(state.items);
      
      toast.success('Đã xóa sản phẩm khỏi giỏ hàng!');
    },
    
    updateQuantity: (state, action: PayloadAction<{ productId: number; quantity: number }>) => {
      const { productId, quantity } = action.payload;
      const item = state.items.find(item => item.product.id === productId);
      
      if (item) {
        // Check stock
        if (quantity > item.product.stock) {
          toast.error(`Chỉ còn ${item.product.stock} sản phẩm trong kho!`);
          return;
        }
        
        // Check minimum quantity
        if (quantity < 1) {
          toast.error('Số lượng phải lớn hơn 0!');
          return;
        }
        
        item.quantity = quantity;
        
        // Recalculate totals
        state.totalPrice = calculateTotalPrice(state.items);
        state.totalItems = calculateTotalItems(state.items);
        
        // Save to localStorage
        saveCartToStorage(state.items);
      }
    },
    
    clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
      state.totalItems = 0;
      
      // Clear localStorage
      localStorage.removeItem(STORAGE_KEYS.CART);
      
      toast.success('Đã xóa tất cả sản phẩm trong giỏ hàng!');
    },
    
    syncCart: (state) => {
      // Sync cart from localStorage (useful after page refresh)
      const items = loadCartFromStorage();
      state.items = items;
      state.totalPrice = calculateTotalPrice(items);
      state.totalItems = calculateTotalItems(items);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  syncCart,
} = cartSlice.actions;

export default cartSlice.reducer;