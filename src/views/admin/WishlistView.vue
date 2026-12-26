<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-start">
    <div class="flex items-center justify-between pb-4 border-b border-border mb-8">
      <div>
        <h1 class="text-2xl md:text-3xl font-black text-dark">قائمة المفضلة ❤️</h1>
        <p class="text-xs text-gray-500 mt-1">منتجاتك المحفوظة للرجوع إليها وشرائها لاحقاً</p>
      </div>
      <button
        v-if="wishlistStore.items.length > 0"
        type="button"
        class="text-xs text-danger font-semibold hover:underline"
        @click="wishlistStore.clearWishlist"
      >
        مسح القائمة
      </button>
    </div>

    <!-- حالة القائمة الفارغة -->
    <div
      v-if="wishlistStore.items.length === 0"
      class="bg-white rounded-3xl p-12 text-center border border-border shadow-sm max-w-md mx-auto my-8"
    >
      <span class="text-6xl mb-4 block">🤍</span>
      <h2 class="text-xl font-bold text-dark mb-2">قائمة مفضلتك فارغة</h2>
      <p class="text-gray-500 text-sm mb-6">تصفح المنتجات واضغط على رمز القلب لحفظ المنتجات المفضلة لديك.</p>
      <router-link to="/category">
        <AppButton variant="primary-light">تصفح المنتجات</AppButton>
      </router-link>
    </div>

    <!-- شبكة المنتجات المفضلة -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div
        v-for="product in wishlistStore.items"
        :key="product.id"
        class="relative group"
      >
        <ProductCard :product="product" />
        <button
          type="button"
          class="absolute top-2 end-2 z-20 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center text-danger hover:scale-110 shadow-sm transition"
          title="حذف من المفضلة"
          @click="wishlistStore.removeFromWishlist(product.id)"
        >
          ✕
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useWishlistStore } from '@/stores/wishlist';
import ProductCard from '@/components/product/ProductCard.vue';
import AppButton from '@/components/common/AppButton.vue';

const wishlistStore = useWishlistStore();
</script>