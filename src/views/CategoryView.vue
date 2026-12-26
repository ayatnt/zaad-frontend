<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- شريط المسار والترويسة -->
    <nav class="flex items-center gap-2 text-xs text-gray-500 mb-6" aria-label="Breadcrumb">
      <router-link to="/" class="hover:text-primary transition">الرئيسية</router-link>
      <span>/</span>
      <span class="text-dark font-medium">{{ currentCategoryName }}</span>
    </nav>

    <div class="flex flex-col lg:flex-row gap-8 items-start">
      <!-- الشريط الجانبي للفلاتر (Sidebar) -->
      <aside class="w-full lg:w-64 bg-white p-5 rounded-2xl border border-border shadow-sm flex-shrink-0 space-y-6">
        <div>
          <h3 class="font-bold text-dark text-base mb-3 pb-2 border-b border-gray-100">الأقسام والتصنيفات</h3>
          <ul class="space-y-1.5 text-sm">
            <li>
              <button
                type="button"
                :class="[
                  'w-full text-start px-3 py-2 rounded-xl transition flex justify-between items-center',
                  !selectedCategoryId ? 'bg-primary text-white font-bold' : 'text-gray-600 hover:bg-gray-50'
                ]"
                @click="selectCategory(null)"
              >
                <span>جميع الأصناف</span>
                <span class="text-xs opacity-80">{{ totalProductsCount }}</span>
              </button>
            </li>
            <li v-for="cat in categories" :key="cat.id">
              <button
                type="button"
                :class="[
                  'w-full text-start px-3 py-2 rounded-xl transition flex justify-between items-center',
                  selectedCategoryId === cat.id ? 'bg-primary text-white font-bold' : 'text-gray-600 hover:bg-gray-50'
                ]"
                @click="selectCategory(cat.id)"
              >
                <span>{{ cat.icon }} {{ cat.name_ar }}</span>
                <span class="text-xs opacity-80">{{ cat.count }}</span>
              </button>
            </li>
          </ul>
        </div>

        <!-- فلتر العروض الخاصة فقط -->
        <div class="pt-4 border-t border-gray-100">
          <label class="flex items-center gap-3 cursor-pointer">
            <input
              v-model="onlyDiscounts"
              type="checkbox"
              class="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary"
            />
            <span class="text-sm font-semibold text-dark">عرض المنتجات المخفضة فقط 🔥</span>
          </label>
        </div>
      </aside>

      <!-- منطقة عرض المنتجات الرئيسية -->
      <main class="flex-grow w-full">
        <!-- شريط الفرز والتحكم بالأعلى -->
        <div class="bg-white p-4 rounded-2xl border border-border mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div class="text-sm text-gray-500">
            عرض <strong class="text-dark">{{ filteredProducts.length }}</strong> منتج متوفر
            <span v-if="searchQuery" class="text-primary font-medium">(نتائج البحث عن: "{{ searchQuery }}")</span>
          </div>

          <!-- قائمة الترتيب -->
          <div class="flex items-center gap-2 w-full sm:w-auto">
            <label for="sortBy" class="text-xs text-gray-500 whitespace-nowrap">ترتيب حسب:</label>
            <select
              id="sortBy"
              v-model="sortBy"
              class="bg-surface border border-border text-dark text-xs rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="default">الافتراضي (الأكثر صلة)</option>
              <option value="price-low">السعر: من الأقل إلى الأعلى</option>
              <option value="price-high">السعر: من الأعلى إلى الأقل</option>
              <option value="rating">الأعلى تقييماً</option>
            </select>
          </div>
        </div>

        <!-- حالة التحميل Loading Skeleton -->
        <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="i in 6" :key="i" class="bg-white p-4 rounded-2xl border border-border animate-pulse space-y-4">
            <div class="bg-gray-200 aspect-square rounded-xl"></div>
            <div class="h-4 bg-gray-200 rounded w-3/4"></div>
            <div class="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>

        <!-- قائمة المنتجات المحملة -->
        <div
          v-else-if="filteredProducts.length > 0"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <ProductCard
            v-for="product in filteredProducts"
            :key="product.id"
            :product="product"
          />
        </div>

        <!-- حالة عدم وجود نتائج (Empty State) -->
        <div v-else class="bg-white border border-border rounded-2xl p-12 text-center max-w-lg mx-auto">
          <div class="text-6xl mb-4">🔍</div>
          <h3 class="text-lg font-bold text-dark mb-2">لم نعثر على أي منتجات مطابقة</h3>
          <p class="text-sm text-gray-500 mb-6">جرب تغيير كلمات البحث أو استعراض تصنيفات أخرى لتجد ما تبحث عنه.</p>
          <AppButton variant="outline" size="sm" @click="resetFilters">
            إعادة تعيين الفلاتر
          </AppButton>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { mockApi } from '@/services/mockService';
import ProductCard from '@/components/product/ProductCard.vue';
import AppButton from '@/components/common/AppButton.vue';

const route = useRoute();
const router = useRouter();

const categories = ref([]);
const allProducts = ref([]);
const loading = ref(true);

const selectedCategoryId = ref(null);
const searchQuery = ref('');
const sortBy = ref('default');
const onlyDiscounts = ref(false);

const loadData = async () => {
  loading.value = true;
  try {
    const [catRes, prodRes] = await Promise.all([
      mockApi.getCategories(),
      mockApi.getProducts()
    ]);
    categories.value = catRes.data;
    allProducts.value = prodRes.data;
    applyRouteParams();
  } catch (error) {
    console.error('خطأ في تحميل المنتجات:', error);
  } finally {
    loading.value = false;
  }
};

const applyRouteParams = () => {
  if (route.query.q) {
    searchQuery.value = route.query.q;
  }
  if (route.params.slug) {
    const cat = categories.value.find(c => c.slug === route.params.slug);
    if (cat) selectedCategoryId.value = cat.id;
  }
};

onMounted(loadData);

watch(() => route.query.q, (newQ) => {
  searchQuery.value = newQ || '';
});

watch(() => route.params.slug, (newSlug) => {
  if (newSlug) {
    const cat = categories.value.find(c => c.slug === newSlug);
    selectedCategoryId.value = cat ? cat.id : null;
  } else {
    selectedCategoryId.value = null;
  }
});

const selectCategory = (catId) => {
  selectedCategoryId.value = catId;
  const cat = categories.value.find(c => c.id === catId);
  if (cat) {
    router.push({ name: 'category', params: { slug: cat.slug } });
  } else {
    router.push({ name: 'category' });
  }
};

const totalProductsCount = computed(() => allProducts.value.length);

const currentCategoryName = computed(() => {
  if (!selectedCategoryId.value) return 'كافة المنتجات';
  const cat = categories.value.find(c => c.id === selectedCategoryId.value);
  return cat ? cat.name_ar : 'الأصناف';
});

const filteredProducts = computed(() => {
  let list = [...allProducts.value];

  if (selectedCategoryId.value) {
    list = list.filter(p => p.category_id === selectedCategoryId.value);
  }

  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }

  if (onlyDiscounts.value) {
    list = list.filter(p => p.oldPrice !== null);
  }

  if (sortBy.value === 'price-low') {
    list.sort((a, b) => a.price - b.price);
  } else if (sortBy.value === 'price-high') {
    list.sort((a, b) => b.price - a.price);
  } else if (sortBy.value === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  }

  return list;
});

const resetFilters = () => {
  selectedCategoryId.value = null;
  searchQuery.value = '';
  onlyDiscounts.value = false;
  sortBy.value = 'default';
  router.push({ name: 'category' });
};
</script>