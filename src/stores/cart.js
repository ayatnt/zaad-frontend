import { defineStore } from 'pinia';
import { mockApi } from '@/services/mockService';

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: JSON.parse(localStorage.getItem('zaad_cart') || '[]'),
    isDrawerOpen: false,
    appliedCoupon: null,
    deliveryFee: 12.00,
    taxRate: 0.15, // ضريبة القيمة المضافة 15%
  }),

  getters: {
    totalItemsCount: (state) => state.items.reduce((acc, item) => acc + item.quantity, 0),

    subtotal: (state) => {
      return state.items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    },

    discountAmount: (state) => {
      if (!state.appliedCoupon) return 0;
      if (state.appliedCoupon.type === 'percentage') {
        return (state.subtotal * state.appliedCoupon.value) / 100;
      }
      return state.appliedCoupon.value;
    },

    taxAmount() {
      const taxableAmount = Math.max(0, this.subtotal - this.discountAmount);
      return taxableAmount * this.taxRate;
    },

    finalTotal() {
      if (this.items.length === 0) return 0;
      return Math.max(0, (this.subtotal - this.discountAmount) + this.taxAmount + this.deliveryFee);
    }
  },

  actions: {
    syncStorage() {
      localStorage.setItem('zaad_cart', JSON.stringify(this.items));
    },

    addToCart(product, quantity = 1) {
      const existing = this.items.find(i => i.product.id === product.id);
      const currentQty = existing ? existing.quantity : 0;

      if (currentQty + quantity > product.stock_qty) {
        throw new Error(`عذراً، أقصى كمية متوفرة في المخزون هي ${product.stock_qty}`);
      }

      if (existing) {
        existing.quantity += quantity;
      } else {
        this.items.push({ product, quantity });
      }
      this.syncStorage();
    },

    updateQuantity(productId, quantity) {
      const item = this.items.find(i => i.product.id === productId);
      if (item) {
        if (quantity <= 0) {
          this.removeFromCart(productId);
          return;
        }
        if (quantity > item.product.stock_qty) {
          throw new Error(`الكمية المطلوبة تتجاوز المخزون المتاح (${item.product.stock_qty})`);
        }
        item.quantity = quantity;
        this.syncStorage();
      }
    },

    removeFromCart(productId) {
      this.items = this.items.filter(i => i.product.id !== productId);
      this.syncStorage();
      if (this.items.length === 0) {
        this.appliedCoupon = null;
      }
    },

    clearCart() {
      this.items = [];
      this.appliedCoupon = null;
      this.syncStorage();
    },

    toggleDrawer(status) {
      this.isDrawerOpen = typeof status === 'boolean' ? status : !this.isDrawerOpen;
    },

    async applyCoupon(code) {
      const response = await mockApi.validateCoupon(code, this.subtotal);
      this.appliedCoupon = response.data;
    },

    removeCoupon() {
      this.appliedCoupon = null;
    }
  }
});