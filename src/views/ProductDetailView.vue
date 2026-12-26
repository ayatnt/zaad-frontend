<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- مسار التنقل التفاعلي -->
    <nav class="flex items-center gap-2 text-xs text-gray-500 mb-8" aria-label="Breadcrumb">
      <router-link to="/" class="hover:text-primary transition">الرئيسية</router-link>
      <span>/</span>
      <router-link to="/category" class="hover:text-primary transition">المنتجات</router-link>
      <span>/</span>
      <span class="text-dark font-medium">{{ product?.name || 'جاري التحميل...' }}</span>
    </nav>

    <div v-if="loading" class="bg-white rounded-3xl p-8 border border-border animate-pulse grid grid-cols-1 md:grid-cols-2 gap-8">
      <div class="bg-gray-200 aspect-square rounded-2xl"></div>
      <div class="space-y-4">
        <div class="h-6 bg-gray-200 rounded w-3/4"></div>
        <div class="h-8 bg-gray-200 rounded w-1/3"></div>
        <div class="h-24 bg-gray-200 rounded w-full"></div>
      </div>
    </div>

    <div v-else-if="product" class="bg-white rounded-3xl border border-border shadow-card overflow-hidden">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-10">
        <!-- صورة المنتج الكبيرة -->
        <div class="relative bg-surface rounded-2xl overflow-hidden flex items-center justify-center p-4">
          <div v-if="product.oldPrice" class="absolute top-4 start-4 z-10">
            <AppBadge variant="accent">خصم {{ discountPercentage }}%</AppBadge>
          </div>
          <img
            :src="product.image"
            :alt="product.name"
            class="w-full max-h-[420px] object-contain rounded-xl hover:scale-105 transition duration-500"
          />
        </div>

        <!-- تفاصيل وخيارات المنتج -->
        <div class="flex flex-col justify-between text-start">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold px-2.5 py-1 bg-gray-100 text-gray-600 rounded-lg">
                كود المنتج: {{ product.sku }}
              </span>
              <div class="flex items-center gap-1 text-amber-500 text-sm font-bold">
                <span>★ {{ product.rating }}</span>
                <span class="text-gray-400 font-normal">({{ product.reviews_count }} تقييم)</span>
              </div>
            </div>

            <h1 class="text-2xl md:text-3xl font-black text-dark">{{ product.name }}</h1>
            <p class="text-xs text-gray-500 font-medium">وحدة البيع: <strong class="text-dark">{{ product.unit }}</strong></p>

            <!-- السعر والتوفير -->
            <div class="flex items-baseline gap-3 pt-2">
              <span class="text-3xl font-black text-primary">
                {{ product.price.toFixed(2) }} <span class="text-sm font-normal">ر.س</span>
              </span>
              <span v-if="product.oldPrice" class="text-base text-gray-400 line-through">
                {{ product.oldPrice.toFixed(2) }} ر.س
              </span>
              <span v-if="product.oldPrice" class="text-xs font-bold text-success">
                (وفرت {{ (product.oldPrice - product.price).toFixed(2) }} ر.س)
              </span>
            </div>

            <!-- الوصف -->
            <p class="text-gray-600 text-sm leading-relaxed border-t border-b border-gray-100 py-4">
              {{ product.description }}
            </p>

            <!-- مؤشر توفر المخزون -->
            <div class="flex items-center gap-2 text-sm">
              <span class="w-3 h-3 rounded-full" :class="product.stock_qty > 0 ? 'bg-success' : 'bg-danger'"></span>
              <span v-if="product.stock_qty > 5" class="text-success font-bold">متوفر في المخزون</span>
              <span v-else-if="product.stock_qty > 0" class="text-accent font-bold">
                متبقي في المخزون {{ product.stock_qty }} قطع فقط!
              </span>
              <span v-else class="text-danger font-bold">نفدت الكمية حالياً</span>
            </div>
          </div>

          <!-- التحكم بالكمية وزر الإضافة للسلة -->
          <div class="pt-6 space-y-4">
            <div class="flex items-center gap-4">
              <span class="text-sm font-semibold text-dark">الكمية:</span>
              <div class="flex items-center border border-border rounded-xl bg-surface p-1">
                <button
                  type="button"
                  class="w-9 h-9 rounded-lg bg-white border border-border flex items-center justify-center hover:bg-gray-100 disabled:opacity-40"
                  :disabled="quantity <= 1"
                  @click="quantity--"
                >
                  -
                </button>
                <input
                  v-model.number="quantity"
                  type="number"
                  min="1"
                  :max="product.stock_qty"
                  readonly
                  class="w-12 text-center bg-transparent font-bold text-sm text-dark focus:outline-none"
                />
                <button
                  type="button"
                  class="w-9 h-9 rounded-lg bg-white border border-border flex items-center justify-center hover:bg-gray-100 disabled:opacity-40"
                  :disabled="quantity >= product.stock_qty"
                  @click="quantity++"
                >
                  +
                </button>
              </div>
              <span class="text-xs text-gray-400">الحد الأقصى: {{ product.stock_qty }}</span>
            </div>

            <!-- رسالة النجاح المنبثقة الخفيفة -->
            <div v-if="addedSuccess" class="p-3 bg-green-50 border border-success/30 text-success text-xs font-bold rounded-xl flex items-center gap-2">
              <span>✓</span> تم إضافة {{ quantity }} من "{{ product.name }}" إلى سلتك بنجاح!
            </div>

            <div class="flex flex-col sm:flex-row gap-3">
              <AppButton
                variant="success"
                size="lg"
                class="flex-grow"
                :disabled="product.stock_qty <= 0"
                @click="addToCart"
              >
                <template #icon-start>
                  <span class="text-lg me-1">🛒</span>
                </template>
                {{ product.stock_qty > 0 ? 'إضافة إلى السلة' : 'غير متوفر' }}
              </AppButton>
              <AppButton
                variant="outline"
                size="lg"
                @click="cartStore.toggleDrawer(true)"
              >
                عرض السلة
              </AppButton>
            </div>
          </div>
        </div>
      </div>

      <!-- تبويبات إضافية (الضمان، سياسة الحفظ) -->
      <div class="bg-surface p-6 border-t border-border grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-500">
        <div class="flex items-center gap-2">
          <span class="text-xl">❄️</span>
          <span>حفظ وتوصيل مبرد لضمان أقصى درجات النقاء والطزاجة.</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-xl">🛡️</span>
          <span>معايير فحص جودة صارمة متوافقة مع سلامة الغذاء.</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-xl">🔁</span>
          <span>إمكانية الاسترجاع الفوري عند الاستلام إذا لم ينل رضاك.</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { mockApi } from '@/services/mockService';
import { useCartStore } from '@/stores/cart';
import AppBadge from '@/components/common/AppBadge.vue';
import AppButton from '@/components/common/AppButton.vue';

const route = useRoute();
const cartStore = useCartStore();

const product = ref(null);
const loading = ref(true);
const quantity = ref(1);
const addedSuccess = ref(false);

onMounted(async () => {
  try {
    const res = await mockApi.getProductById(route.params.id);
    product.value = res.data;
  } catch (err) {
    console.error('فشل جلب تفاصيل المنتج:', err);
  } finally {
    loading.value = false;
  }
});

const discountPercentage = computed(() => {
  if (!product.value?.oldPrice) return 0;
  return Math.round(((product.value.oldPrice - product.value.price) / product.value.oldPrice) * 100);
});

const addToCart = () => {
  if (!product.value) return;
  try {
    cartStore.addToCart(product.value, quantity.value);
    addedSuccess.value = true;
    setTimeout(() => {
      addedSuccess.value = false;
    }, 3000);
  } catch (err) {
    alert(err.message);
  }
};
</script>