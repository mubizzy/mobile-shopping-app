import { create } from 'zustand';
import { supabase } from '../supabase';
import { useAuthStore } from './authStore';

export type CartItem = {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'id'>) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  checkTablesExist: () => Promise<{ exists: boolean; error: any | null }>;
  checkout: () => Promise<{ success: boolean; error: any | null }>;
};

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  
  addItem: (newItem) => {
    set((state) => {
      // Check if item already exists in cart
      const existingItemIndex = state.items.findIndex(
        (item) => item.productId === newItem.productId
      );
      
      if (existingItemIndex >= 0) {
        // Update quantity if item exists
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex].quantity += newItem.quantity;
        return { items: updatedItems };
      } else {
        // Add new item with unique id
        return { 
          items: [
            ...state.items, 
            { ...newItem, id: Math.random().toString(36).substr(2, 9) }
          ] 
        };
      }
    });
  },
  
  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((item) => item.productId !== productId)
    }));
  },
  
  updateQuantity: (productId, quantity) => {
    set((state) => ({
      items: state.items.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    }));
  },
  
  clearCart: () => {
    set({ items: [] });
  },
  
  getTotal: () => {
    return get().items.reduce(
      (total, item) => total + item.price * item.quantity, 
      0
    );
  },
  
  checkTablesExist: async () => {
    try {
      // Try to query the orders table to see if it exists
      const { error } = await supabase
        .from('orders')
        .select('id')
        .limit(1);
      
      // If there's an error about the table not existing
      if (error && (
        error.message.includes('could not find the table') ||
        error.message.includes('not found in the schema cache')
      )) {
        return { 
          exists: false, 
          error: {
            message: 'Database tables not set up. Please run the SQL in supabase-schema.sql in your Supabase project.'
          }
        };
      }
      
      // Try to query the order_items table to see if it exists
      const { error: itemsError } = await supabase
        .from('order_items')
        .select('id')
        .limit(1);
      
      if (itemsError && (
        itemsError.message.includes('could not find the table') ||
        itemsError.message.includes('not found in the schema cache')
      )) {
        return { 
          exists: false, 
          error: {
            message: 'Database tables not set up. Please run the SQL in supabase-schema.sql in your Supabase project.'
          }
        };
      }
      
      // If we got here, both tables exist
      return { exists: true, error: null };
    } catch (error) {
      console.error('Error checking tables:', error);
      return { exists: false, error };
    }
  },
  
  checkout: async () => {
    try {
      // First check if the required tables exist
      const { exists, error: tablesError } = await get().checkTablesExist();
      
      if (!exists) {
        return { success: false, error: tablesError };
      }
      const { user } = useAuthStore.getState();
      
      if (!user) {
        return { success: false, error: 'User not authenticated' };
      }
      
      const items = get().items;
      const total = get().getTotal();
      
      // Create order in Supabase
      const { data, error } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          total_amount: total,
          status: 'pending',
          created_at: new Date().toISOString(),
        })
        .select('id')
        .single();
      
      if (error) {
        // Check if the error is about missing table
        if (error.message && (
          error.message.includes('could not find the table') ||
          error.message.includes('not found in the schema cache')
        )) {
          return { 
            success: false, 
            error: {
              message: 'Database tables not set up. Please run the SQL in supabase-schema.sql in your Supabase project to create the necessary tables.'
            }
          };
        }
        throw error;
      }
      
      // Add order items
      const orderItems = items.map(item => ({
        order_id: data.id,
        product_id: item.productId,
        quantity: item.quantity,
        price: item.price,
      }));
      
      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);
      
      if (itemsError) {
        // Check if the error is about missing table
        if (itemsError.message && (
          itemsError.message.includes('could not find the table') ||
          itemsError.message.includes('not found in the schema cache')
        )) {
          return { 
            success: false, 
            error: {
              message: 'Database tables not set up. Please run the SQL in supabase-schema.sql in your Supabase project to create the necessary tables.'
            }
          };
        }
        throw itemsError;
      }
      
      // Clear cart after successful checkout
      get().clearCart();
      
      return { success: true, error: null };
    } catch (error) {
      console.error('Checkout error:', error);
      return { success: false, error };
    }
  },
}));