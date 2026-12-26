import { defineStore } from 'pinia';
import { dummyUser } from '@/data/dummyData';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: dummyUser, // مفعل افتراضياً لتجربة المتجر
    token: localStorage.getItem('zaad_token') || 'dummy-jwt-token-zaad',
    isAuthenticated: true,
  }),

  actions: {
    login(credentials) {
      this.user = dummyUser;
      this.token = 'dummy-jwt-token-zaad';
      this.isAuthenticated = true;
      localStorage.setItem('zaad_token', this.token);
    },
    logout() {
      this.user = null;
      this.token = null;
      this.isAuthenticated = false;
      localStorage.removeItem('zaad_token');
    },
    addAddress(newAddress) {
      const id = Date.now();
      this.user.addresses.push({ id, ...newAddress, is_default: false });
    }
  }
});