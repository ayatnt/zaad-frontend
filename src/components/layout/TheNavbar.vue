<template>
  <!-- ترويسة زجاجية شفافة عائمة تلصق بأعلى الشاشة -->
  <header class="sticky top-0 z-50 backdrop-blur-2xl bg-white/75 border-b border-slate-200/50 shadow-[0_4px_30px_rgba(0,0,0,0.03)] transition-all duration-300 text-start font-sans">
    
    <!-- شريط الإعلان العلوي الصغير بلمسة زجاجية -->
    <div class="bg-gradient-to-r from-emerald-900/90 via-teal-900/90 to-emerald-950/90 text-[11px] py-1.5 px-4 text-center text-emerald-200 backdrop-blur-md border-b border-emerald-500/10">
      ✨ توصيل فائق السرعة مجاني للطلبات الأكثر من 150 ر.س | كود خصم إضافي: <span class="text-amber-300 font-mono font-bold tracking-wider">ZAAD10</span>
    </div>

    <!-- الشريط الرئيسي للترويسة -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4 sm:gap-6">
      
      <!-- الشعار ومحدد موقع التوصيل الفاخر -->
      <div class="flex items-center gap-4 sm:gap-6 flex-shrink-0">
        <router-link to="/" class="flex items-center gap-3 group">
          <div class="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-2xl text-white shadow-lg shadow-emerald-600/25 border border-white/30 group-hover:scale-105 transition-transform duration-300">
            🥗
          </div>
          <div class="flex flex-col">
            <span class="text-2xl font-black text-slate-900 tracking-tight leading-none">زاد</span>
            <span class="text-[10px] text-emerald-700 font-extrabold tracking-widest uppercase mt-0.5">MARKETPLACE</span>
          </div>
        </router-link>

        <!-- كبسولة موقع التوصيل الزجاجية (Location Pill) -->
        <div class="hidden lg:flex items-center gap-2.5 bg-slate-100/60 hover:bg-slate-100/90 backdrop-blur-md border border-slate-200/60 px-3.5 py-1.5 rounded-2xl cursor-pointer transition-all duration-200 shadow-sm">
          <span class="text-base text-emerald-600 animate-pulse">📍</span>
          <div class="flex flex-col">
            <span class="text-[10px] text-slate-400 font-bold leading-none">التوصيل السريع إلى:</span>
            <span class="text-xs font-black text-slate-800 flex items-center gap-1.5 mt-0.5">
              حي الملقا، الرياض
              <span class="text-[9px] text-slate-400">▼</span>
            </span>
          </div>
        </div>
      </div>

      <!-- حقل البحث الزجاجي العائم -->
      <div class="flex-grow max-w-xl relative hidden md:block">
        <form @submit.prevent="executeSearch">
          <input
            v-model="searchQuery"
            type="search"
            placeholder="ابحث عن خضار طازجة، فواكه، لحوم، أجبان فاخرة..."
            class="w-full bg-slate-100/60 hover:bg-slate-100/80 focus:bg-white/90 backdrop-blur-md border border-slate-200/80 text-slate-900 placeholder-slate-400 rounded-2xl px-4 py-3 ps-11 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 shadow-inner transition-all duration-300"
          />
          <button type="submit" class="absolute inset-y-0 start-0 ps-3.5 flex items-center text-slate-400 hover:text-emerald-600 transition" aria-label="بحث">
            🔍
          </button>
        </form>
      </div>

      <!-- أزرار الإجراءات الزجاجية -->
      <div class="flex items-center gap-2.5 sm:gap-3 flex-shrink-0">
        
        <!-- زر لوحة الإدارة الفاخر (يظهر للأدمن فقط) -->
        <router-link
          v-if="authStore.user && authStore.user.role === 'admin'"
          to="/admin"
          class="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white px-3.5 py-2.5 rounded-2xl text-xs font-bold transition shadow-md shadow-orange-500/20 flex items-center gap-1.5 border border-white/20 active:scale-95"
        >
          <span>⚙️</span>
          <span class="hidden xl:inline">لوحة الإدارة</span>
        </router-link>

        <!-- زر المفضلة الزجاجي -->
        <router-link
          to="/wishlist"
          class="w-11 h-11 rounded-2xl bg-slate-100/60 hover:bg-white backdrop-blur-md border border-slate-200/60 flex items-center justify-center text-slate-600 hover:text-red-500 relative transition shadow-sm active:scale-95"
          title="قائمة المفضلة"
        >
          <span class="text-lg">🤍</span>
          <span
            v-if="wishlistStore.totalWishlistCount > 0"
            class="absolute -top-1 -end-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm animate-pulse"
          >
            {{ wishlistStore.totalWishlistCount }}
          </span>
        </router-link>

        <!-- زر الحساب الشخصي الزجاجي -->
        <router-link
          to="/account"
          class="flex items-center gap-2 bg-slate-100/60 hover:bg-white backdrop-blur-md border border-slate-200/60 px-3.5 py-2.5 rounded-2xl text-xs font-bold text-slate-700 transition shadow-sm active:scale-95"
        >
          <span class="text-sm">👤</span>
          <span class="hidden sm:inline">{{ authStore.user ? authStore.user.name : 'حسابي' }}</span>
        </router-link>

        <!-- كبسولة السلة الذكية مع انيميشن الإضاءة -->
        <button
          type="button"
          class="bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 active:scale-95 text-white px-4 py-2.5 rounded-2xl text-xs font-black flex items-center gap-2.5 shadow-lg shadow-emerald-700/20 border border-white/20 transition-all duration-300"
          @click="cartStore.toggleDrawer(true)"
        >
          <span class="text-base">🛒</span>
          <div class="flex flex-col text-start leading-none hidden sm:flex">
            <span class="text-[10px] text-emerald-100 font-medium">{{ cartStore.totalItemsCount }} أصناف</span>
            <span class="text-xs font-mono font-black mt-0.5">{{ cartStore.subtotal.toFixed(2) }} ر.س</span>
          </div>
          <span v-if="cartStore.totalItemsCount > 0" class="sm:hidden bg-white text-emerald-700 px-1.5 py-0.5 rounded-full text-[10px] font-bold">
            {{ cartStore.totalItemsCount }}
          </span>
        </button>

      </div>
    </div>

    <!-- شريط الأقسام السريع شبه الشفاف أسفل الترويسة -->
    <div class="border-t border-slate-200/40 bg-white/40 backdrop-blur-md hidden sm:block">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-6 overflow-x-auto text-xs font-bold text-slate-600">
        <router-link to="/category" class="hover:text-emerald-700 transition flex items-center gap-1.5 whitespace-nowrap">
          <span>🏷️</span>
          <span>كافة الأقسام</span>
        </router-link>
        <router-link to="/category/produce" class="hover:text-emerald-700 transition flex items-center gap-1.5 whitespace-nowrap">
          <span>🍎</span>
          <span>خضار وفواكه طازجة</span>
        </router-link>
        <router-link to="/category/dairy" class="hover:text-emerald-700 transition flex items-center gap-1.5 whitespace-nowrap">
          <span>🧀</span>
          <span>ألبان وأجبان عضوية</span>
        </router-link>
        <router-link to="/category/meat" class="hover:text-emerald-700 transition flex items-center gap-1.5 whitespace-nowrap">
          <span>🥩</span>
          <span>لحوم ودواجن مبردة</span>
        </router-link>
        <router-link to="/category/bakery" class="hover:text-emerald-700 transition flex items-center gap-1.5 whitespace-nowrap">
          <span>🥖</span>
          <span>مخبوزات ساخنة</span>
        </router-link>
        <router-link to="/category/beverages" class="hover:text-emerald-700 transition flex items-center gap-1.5 whitespace-nowrap">
          <span>🧃</span>
          <span>عصائر ومشروبات طبيعية</span>
        </router-link>
      </nav>
    </div>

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