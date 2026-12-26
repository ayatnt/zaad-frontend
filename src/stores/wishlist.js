import { defineStore } from 'pinia';

export const useWishlistStore = defineStore('wishlist', {
  state: () => ({
    items: JSON.parse(localStorage.getItem('zaad_wishlist') || '[]'),
  }),

  getters: {
    totalWishlistCount: (state) => state.items.length,
    isInWishlist: (state) => (productId) => state.items.some(p => p.id === productId),
  },

  actions: {
    syncStorage() {
      localStorage.setItem('zaad_wishlist', JSON.stringify(this.items));
    },

    toggleWishlist(product) {
      const index = this.items.findIndex(p => p.id === product.id);
      if (index > -1) {
        this.items.splice(index, 1);
      } else {
        this.items.push(product);
      }
      this.syncStorage();
    },

    removeFromWishlist(productId) {
      this.items = this.items.filter(p => p.id !== productId);
      this.syncStorage();
    },

    clearWishlist() {
      this.items = [];
      this.syncStorage();
    }
  }
});