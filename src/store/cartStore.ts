/**
 * Cart Store
 * Global state management for shopping cart
 */

import { create } from 'zustand';
import { ORDER_CONFIG } from '../constants';
import { Addon, CartItem, MenuItem } from '../types';

interface CartStore {
  items: CartItem[];
  restaurantId: string | null;
  tableNumber: string | null;
  
  // Computed values
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  itemCount: number;
  
  // Actions
  addItem: (menuItem: MenuItem, quantity?: number, specialInstructions?: string, addons?: Addon[]) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  updateInstructions: (itemId: string, instructions: string) => void;
  clearCart: () => void;
  setRestaurant: (restaurantId: string, tableNumber?: string) => void;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  restaurantId: null,
  tableNumber: null,
  subtotal: 0,
  tax: 0,
  deliveryFee: 0,
  total: 0,
  itemCount: 0,

  addItem: (menuItem, quantity = 1, specialInstructions, addons) => {
    const state = get();
    const existingItemIndex = state.items.findIndex(
      item => item.menuItem.id === menuItem.id && 
              item.specialInstructions === specialInstructions
    );

    let newItems: CartItem[];
    
    if (existingItemIndex >= 0) {
      // Update existing item
      newItems = [...state.items];
      newItems[existingItemIndex] = {
        ...newItems[existingItemIndex],
        quantity: newItems[existingItemIndex].quantity + quantity,
      };
    } else {
      // Add new item
      const newItem: CartItem = {
        id: `${menuItem.id}-${Date.now()}`,
        menuItem,
        quantity,
        specialInstructions,
        addons,
      };
      newItems = [...state.items, newItem];
    }

    const subtotal = calculateSubtotal(newItems);
    const tax = subtotal * ORDER_CONFIG.TAX_RATE;
    const deliveryFee = subtotal >= ORDER_CONFIG.FREE_DELIVERY_THRESHOLD ? 0 : ORDER_CONFIG.DELIVERY_FEE;
    const total = subtotal + tax + deliveryFee;
    const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

    set({
      items: newItems,
      subtotal,
      tax,
      deliveryFee,
      total,
      itemCount,
    });
  },

  removeItem: (itemId) => {
    const state = get();
    const newItems = state.items.filter(item => item.id !== itemId);
    
    const subtotal = calculateSubtotal(newItems);
    const tax = subtotal * ORDER_CONFIG.TAX_RATE;
    const deliveryFee = subtotal >= ORDER_CONFIG.FREE_DELIVERY_THRESHOLD ? 0 : ORDER_CONFIG.DELIVERY_FEE;
    const total = subtotal + tax + deliveryFee;
    const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

    set({
      items: newItems,
      subtotal,
      tax,
      deliveryFee,
      total,
      itemCount,
    });
  },

  updateQuantity: (itemId, quantity) => {
    const state = get();
    
    if (quantity <= 0) {
      get().removeItem(itemId);
      return;
    }

    const newItems = state.items.map(item =>
      item.id === itemId ? { ...item, quantity } : item
    );

    const subtotal = calculateSubtotal(newItems);
    const tax = subtotal * ORDER_CONFIG.TAX_RATE;
    const deliveryFee = subtotal >= ORDER_CONFIG.FREE_DELIVERY_THRESHOLD ? 0 : ORDER_CONFIG.DELIVERY_FEE;
    const total = subtotal + tax + deliveryFee;
    const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

    set({
      items: newItems,
      subtotal,
      tax,
      deliveryFee,
      total,
      itemCount,
    });
  },

  updateInstructions: (itemId, instructions) => {
    set((state) => ({
      items: state.items.map(item =>
        item.id === itemId ? { ...item, specialInstructions: instructions } : item
      ),
    }));
  },

  clearCart: () => {
    set({
      items: [],
      restaurantId: null,
      tableNumber: null,
      subtotal: 0,
      tax: 0,
      deliveryFee: 0,
      total: 0,
      itemCount: 0,
    });
  },

  setRestaurant: (restaurantId, tableNumber) => {
    set({ restaurantId, tableNumber });
  },
}));

// Helper function
function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => {
    const itemPrice = item.menuItem.price;
    const addonsPrice = item.addons?.reduce((addonSum, addon) => addonSum + addon.price, 0) || 0;
    return sum + (itemPrice + addonsPrice) * item.quantity;
  }, 0);
}
