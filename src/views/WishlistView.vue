<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-start" dir="rtl">
    
    <!-- مسار التنقل التفاعلي Breadcrumb -->
    <nav class="flex items-center gap-2 text-xs text-gray-500 mb-6" aria-label="Breadcrumb">
      <router-link to="/" class="hover:text-primary transition">الرئيسية</router-link>
      <span>/</span>
      <span class="text-dark font-medium">قائمة المفضلة</span>
    </nav>

    <!-- ترويسة الصفحة -->
    <div class="flex items-center justify-between pb-4 border-b border-border mb-8">
      <div>
        <h1 class="text-2xl md:text-3xl font-black text-dark flex items-center gap-2">
          <span>قائمة المفضلة</span>
          <span class="text-2xl">❤️</span>
          <span v-if="wishlistStore.items.length > 0" class="text-sm font-semibold text-gray-500">
            ({{ wishlistStore.totalWishlistCount }} منتجات)
          </span>
        </h1>
        <p class="text-xs text-gray-500 mt-1">المنتجات التي قمت بحفظها للرجوع إليها وشرائها في أي وقت</p>
      </div>

      <button
        v-if="wishlistStore.items.length > 0"
        type="button"
        class="text-xs text-danger font-semibold hover:underline flex items-center gap-1 transition"
        @click="confirmClearWishlist"
      >
        <span>🗑️</span>
        <span>مسح القائمة بالكامل</span>
      </button>
    </div>

    <!-- رسالة نجاح الإضافة للسلة المؤقتة -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="transform -translate-y-2 opacity-0"
      enter-to-class="transform translate-y-0 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="transform translate-y-0 opacity-100"
      leave-to-class="transform -translate-y-2 opacity-0"
    >
      <div
        v-if="toastMessage"
        class="mb-6 p-4 bg-green-50 border border-green-200 rounded-2xl flex items-center justify-between text-xs font-bold text-success shadow-sm"
      >
        <div class="flex items-center gap-2">
          <span>✓</span>
          <span>{{ toastMessage }}</span>
        </div>
        <button
          type="button"
          class="text-xs text-primary underline"
          @click="cartStore.toggleDrawer(true)"
        >
          عرض السلة
        </button>
      </div>
    </transition>

    <!-- 1. حالة القائمة الفارغة (Empty State) -->
    <div
      v-if="wishlistStore.items.length === 0"
      class="bg-white rounded-3xl p-12 text-center border border-border shadow-sm max-w-lg mx-auto my-12 space-y-4"
    >
      <div class="w-24 h-24 bg-surface rounded-full flex items-center justify-center text-5xl mx-auto text-gray-300">
        🤍
      </div>
      <h2 class="text-xl font-bold text-dark">قائمة مفضلتك فارغة حالياً</h2>
      <p class="text-gray-500 text-sm leading-relaxed">
        لم تقم بحفظ أي منتج حتى الآن. يمكنك استكشاف أصناف الخضار، الفواكه، والمؤن والضغط على رمز القلب لحفظها هنا.
      </p>
      <div class="pt-2">
        <router-link to="/category">
          <AppButton variant="primary-light" size="lg">
            تصفح منتجات زاد
          </AppButton>
        </router-link>
      </div>
    </div>

    <!-- 2. شبكة المنتجات المفضلة -->
    <div
      v-else
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      <article
        v-for="product in wishlistStore.items"
        :key="product.id"
        class="bg-white rounded-2xl border border-border shadow-card hover:shadow-float transition duration-300 flex flex-col justify-between overflow-hidden relative group"
      >
        <!-- زر الحذف من المفضلة السريع -->
        <button
          type="button"
          class="absolute top-3 end-3 z-20 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-danger hover:bg-red-50 hover:scale-110 shadow-sm transition"
          title="إزالة من المفضلة"
          @click="wishlistStore.removeFromWishlist(product.id)"
        >
          ✕
        </button>

        <!-- صورة المنتج وشارات الخصم -->
        <div class="relative overflow-hidden bg-gray-50 aspect-square">
          <div v-if="product.oldPrice" class="absolute top-3 start-3 z-10">
            <AppBadge variant="accent">
              خصم {{ Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) }}%
            </AppBadge>
          </div>

          <img
            :src="product.image"
            :alt="product.name"
            loading="lazy"
            class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
        </div>

        <!-- تفاصيل المنتج -->
        <div class="p-4 flex flex-col flex-grow">
          <div class="text-xs text-gray-500 mb-1 font-medium">{{ product.unit }}</div>
          
          <router-link
            :to="`/product/${product.id}`"
            class="text-dark font-bold text-base hover:text-primary-light line-clamp-1 mb-2 transition"
          >
            {{ product.name }}
          </router-link>

          <!-- التقييم -->
          <div class="flex items-center gap-1 mb-3 text-amber-500 text-xs">
            <span>★</span>
            <span class="font-bold text-dark">{{ product.rating }}</span>
            <span class="text-gray-400">({{ product.reviews_count }})</span>
          </div>

          <!-- الأسعار وزر النقل للسلة -->
          <div class="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
            <div>
              <div class="text-lg font-extrabold text-primary">
                {{ product.price.toFixed(2) }} <span class="text-xs font-normal">ر.س</span>
              </div>
              <div v-if="product.oldPrice" class="text-xs text-gray-400 line-through">
                {{ product.oldPrice.toFixed(2) }} ر.س
              </div>
            </div>

            <!-- زر الإضافة للسلة مباشرة -->
            <AppButton
              variant="success"
              size="sm"
              :disabled="product.stock_qty <= 0"
              @click="handleAddToCart(product)"
            >
              <template #icon-start>
                <span class="me-1">🛒</span>
              </template>
              {{ product.stock_qty > 0 ? 'أضف للسلة' : 'نفد' }}
            </AppButton>
          </div>
        </div>
      </article>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useWishlistStore } from '@/stores/wishlist';
import { useCartStore } from '@/stores/cart';
import AppBadge from '@/components/common/AppBadge.vue';
import AppButton from '@/components/common/AppButton.vue';

const wishlistStore = useWishlistStore();
const cartStore = useCartStore();

const toastMessage = ref('');

const handleAddToCart = (product) => {
  try {
    cartStore.addToCart(product, 1);
    toastMessage.value = `تمت إضافة "${product.name}" إلى سلتك بنجاح!`;
    setTimeout(() => {
      toastMessage.value = '';
    }, 3500);
  } catch (err) {
    alert(err.message);
  }
};

const confirmClearWishlist = () => {
  if (confirm('هل أنت متأكد من رغبتك في تفريغ قائمة المفضلة؟')) {
    wishlistStore.clearWishlist();
  }
};
</script>