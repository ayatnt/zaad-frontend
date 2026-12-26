<template>
  <header class="sticky top-0 z-40 backdrop-blur-xl bg-blue-900/90 text-white shadow-lg border-b border-white/10 transition-all duration-300">
    
    <!-- شريط الإعلانات الصغير بالأعلى -->
    <div class="bg-blue-950/80 text-[11px] py-1.5 px-4 text-center text-blue-200 border-b border-white/5">
      توصيل مجاني للطلبات الأكثر من 150 ر.س | كود خصم إضافي: <span class="text-orange-400 font-bold font-mono">ZAAD10</span>
    </div>

    <!-- شريط التنقل الرئيسي -->
    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
      
      <!-- شعار زاد مع تأثير التوهج عند التحويم -->
      <router-link to="/" class="flex items-center gap-2.5 text-2xl font-black text-white flex-shrink-0 group">
        <span class="w-10 h-10 rounded-2xl bg-emerald-500 group-hover:bg-emerald-400 flex items-center justify-center text-xl shadow-lg shadow-emerald-500/20 transition-all duration-300 group-hover:scale-105">
          🥗
        </span>
        <span class="tracking-tight">زاد<span class="text-orange-400 text-sm font-semibold ms-1">ماركت</span></span>
      </router-link>

      <!-- حقل البحث الذكي مع أيقونة البحث -->
      <div class="flex-grow max-w-xl relative hidden sm:block">
        <form @submit.prevent="executeSearch">
          <input
            v-model="searchQuery"
            type="search"
            placeholder="ابحث عن خضار، فواكه، ألبان، مؤن طازجة..."
            class="w-full bg-white/10 border border-white/15 text-white placeholder-blue-200/60 rounded-2xl px-4 py-2.5 ps-10 text-xs sm:text-sm focus:outline-none focus:bg-white/15 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300"
          />
          <button type="submit" class="absolute inset-y-0 start-0 ps-3.5 flex items-center text-blue-300 hover:text-white" aria-label="بحث">
            🔍
          </button>
        </form>
      </div>

      <!-- الإجراءات (المفضلة، السلة، الحساب، الإدارة) -->
      <div class="flex items-center gap-2.5 sm:gap-3">
        
        <!-- زر لوحة الإدارة (يظهر تلقائياً للمدير) -->
        <router-link
          v-if="authStore.user && authStore.user.role === 'admin'"
          to="/admin"
          class="bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-1 shadow-md shadow-orange-500/20"
        >
          <span>⚙️</span>
          <span class="hidden md:inline">الإدارة</span>
        </router-link>

        <!-- زر المفضلة -->
        <router-link
          to="/wishlist"
          class="relative hover:bg-white/10 p-2.5 rounded-2xl text-white transition flex items-center"
          title="قائمة المفضلة"
        >
          <span class="text-lg">🤍</span>
          <span
            v-if="wishlistStore.totalWishlistCount > 0"
            class="absolute top-1 end-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold animate-pulse"
          >
            {{ wishlistStore.totalWishlistCount }}
          </span>
        </router-link>

        <!-- زر الحساب الشخصي -->
        <router-link
          to="/account"
          class="flex items-center gap-2 hover:bg-white/10 px-3 py-2 rounded-2xl text-xs font-bold transition border border-transparent hover:border-white/10"
        >
          <span>👤</span>
          <span class="hidden lg:inline">{{ authStore.user ? authStore.user.name : 'حسابي' }}</span>
        </router-link>

        <!-- زر سلة التسوق مع انيميشن نبض العدد -->
        <button
          type="button"
          class="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-2xl text-xs font-black flex items-center gap-2 transition-all duration-300 shadow-lg shadow-emerald-600/30 active:scale-95"
          @click="cartStore.toggleDrawer(true)"
        >
          <span>🛒</span>
          <span class="hidden sm:inline">السلة</span>
          <span
            v-if="cartStore.totalItemsCount > 0"
            class="bg-orange-500 text-white text-[11px] px-2 py-0.5 rounded-full font-bold animate-bounce"
          >
            {{ cartStore.totalItemsCount }}
          </span>
        </button>

      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '@/stores/cart';
import { useAuthStore } from '@/stores/auth';
import { useWishlistStore } from '@/stores/wishlist';

const router = useRouter();
const cartStore = useCartStore();
const authStore = useAuthStore();
const wishlistStore = useWishlistStore();

const searchQuery = ref('');

const executeSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({ name: 'category', query: { q: searchQuery.value } });
  }
};
</script>