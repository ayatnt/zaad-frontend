import { defineStore } from 'pinia';
import { mockApi } from '../services/api';

export const useProductStore = defineStore('products', {
  state: () => ({
    products: [],
    categories: [],
    selectedCategoryId: null,
    searchQuery: '',
    sortBy: 'featured', // featured, price_asc, price_desc, rating
    isLoading: false,
    error: null,
  }),

  getters: {
    filteredProducts: (state) => {
      let list = [...state.products];

      if (state.selectedCategoryId) {
        list = list.filter(p => p.category_id === Number(state.selectedCategoryId));
      }

      if (state.searchQuery.trim()) {
        const q = state.searchQuery.toLowerCase();
        list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
      }

      // الترتيب
      if (state.sortBy === 'price_asc') list.sort((a, b) => a.price - b.price);
      if (state.sortBy === 'price_desc') list.sort((a, b) => b.price - a.price);
      if (state.sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);

      return list;
    },

    featuredProducts: (state) => state.products.filter(p => p.is_featured),
    discountedProducts: (state) => state.products.filter(p => p.discount_percent > 0)
  },

  actions: {
    async fetchAll() {
      this.isLoading = true;
      try {
        const [prodRes, catRes] = await Promise.all([
          mockApi.getProducts(),
          mockApi.getCategories()
        ]);
        this.products = prodRes.data;
        this.categories = catRes.data;
      } catch (err) {
        this.error = 'تعذر تحميل المنتجات، حاول مرة أخرى';
      } finally {
        this.isLoading = false;
      }
    }
  }
});