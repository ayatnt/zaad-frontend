<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-start">
    <div class="flex flex-col md:flex-row gap-8 items-start">
      
      <!-- الشريط الجانبي للمستخدم (User Profile Sidebar) -->
      <aside class="w-full md:w-72 bg-white rounded-3xl border border-border p-6 shadow-sm flex-shrink-0 space-y-6">
        <div class="flex items-center gap-3 pb-6 border-b border-gray-100">
          <div class="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center text-2xl font-black">
            {{ userInitials }}
          </div>
          <div class="min-w-0">
            <h2 class="font-bold text-dark text-base truncate">{{ authStore.user?.name }}</h2>
            <p class="text-xs text-gray-400 truncate">{{ authStore.user?.email }}</p>
          </div>
        </div>

        <!-- قائمة التبويبات -->
        <nav class="space-y-1.5">
          <button
            type="button"
            :class="[
              'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition',
              activeTab === 'orders' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-50'
            ]"
            @click="activeTab = 'orders'"
          >
            <span>📦</span>
            <span>سجل طلباتي</span>
          </button>

          <button
            type="button"
            :class="[
              'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition',
              activeTab === 'addresses' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-50'
            ]"
            @click="activeTab = 'addresses'"
          >
            <span>📍</span>
            <span>دفتر العناوين</span>
          </button>

          <button
            type="button"
            :class="[
              'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition',
              activeTab === 'profile' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-50'
            ]"
            @click="activeTab = 'profile'"
          >
            <span>⚙️</span>
            <span>الملف الشخصي</span>
          </button>
        </nav>

        <div class="pt-6 border-t border-gray-100">
          <button
            type="button"
            class="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-danger hover:bg-red-50 transition"
            @click="handleLogout"
          >
            <span>🚪</span>
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      <!-- محتوى التبويب المختار (Content Area) -->
      <main class="flex-grow w-full bg-white rounded-3xl border border-border p-6 md:p-8 shadow-sm">
        
        <!-- تبويب 1: سجل الطلبات (FR-1.5) -->
        <section v-if="activeTab === 'orders'" class="space-y-6">
          <div class="flex items-center justify-between pb-4 border-b border-gray-100">
            <div>
              <h2 class="text-xl font-bold text-dark">سجل الطلبات السابقة</h2>
              <p class="text-xs text-gray-500 mt-1">تتبع مشترياتك السابقة وأعد طلب مقاضيك بنقرة واحدة</p>
            </div>
            <AppBadge variant="primary">{{ pastOrders.length }} طلبات</AppBadge>
          </div>

          <div class="space-y-4">
            <article
              v-for="order in pastOrders"
              :key="order.id"
              class="border border-border rounded-2xl p-5 hover:border-gray-300 transition"
            >
              <div class="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-100">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="font-mono font-bold text-dark text-sm">{{ order.id }}</span>
                    <AppBadge :variant="getStatusBadgeVariant(order.status)">
                      {{ getStatusLabel(order.status) }}
                    </AppBadge>
                  </div>
                  <span class="text-xs text-gray-400 mt-1 block">تاريخ الطلب: {{ order.date }}</span>
                </div>

                <div class="text-end">
                  <div class="text-base font-black text-primary">{{ order.total.toFixed(2) }} ر.س</div>
                  <span class="text-xs text-gray-400">{{ order.itemsCount }} أصناف</span>
                </div>
              </div>

              <!-- معاينة المنتجات وأزرار الإجراءات -->
              <div class="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <p class="text-xs text-gray-500">
                  الأصناف: <span class="text-dark font-medium">{{ order.itemsSummary }}</span>
                </p>

                <!-- زر إعادة الطلب بنقرة واحدة (FR-1.5 One-Click Reorder) -->
                <AppButton
                  variant="success"
                  size="sm"
                  class="whitespace-nowrap"
                  @click="reorder(order)"
                >
                  <template #icon-start>
                    <span class="me-1">🔁</span>
                  </template>
                  إعادة الطلب بنقرة
                </AppButton>
              </div>
            </article>
          </div>
        </section>

        <!-- تبويب 2: إدارة العناوين (FR-1.4) -->
        <section v-else-if="activeTab === 'addresses'" class="space-y-6">
          <div class="flex items-center justify-between pb-4 border-b border-gray-100">
            <div>
              <h2 class="text-xl font-bold text-dark">عناوين التوصيل المسجلة</h2>
              <p class="text-xs text-gray-500 mt-1">حدد عنوانك الافتراضي لتسريع تجربة الدفع والتوصيل</p>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              v-for="addr in authStore.user.addresses"
              :key="addr.id"
              class="border border-border rounded-2xl p-5 relative bg-surface"
            >
              <div class="flex justify-between items-start mb-2">
                <span class="font-bold text-dark text-sm">{{ addr.district }}</span>
                <span v-if="addr.is_default" class="text-[10px] bg-primary text-white px-2 py-0.5 rounded-full font-bold">
                  افتراضي
                </span>
              </div>
              <p class="text-xs text-gray-600 mb-1">{{ addr.city }} - {{ addr.street }}</p>
              <p class="text-xs text-gray-400 mb-4">{{ addr.notes }}</p>
            </div>
          </div>
        </section>

        <!-- تبويب 3: الملف الشخصي (FR-1.4) -->
        <section v-else-if="activeTab === 'profile'" class="space-y-6 max-w-xl">
          <div class="pb-4 border-b border-gray-100">
            <h2 class="text-xl font-bold text-dark">البيانات الشخصية</h2>
            <p class="text-xs text-gray-500 mt-1">تحديث معلومات الاتصال والاسم</p>
          </div>

          <form class="space-y-4" @submit.prevent="updateProfile">
            <AppInput v-model="profileForm.name" label="الاسم الكامل" />
            <AppInput v-model="profileForm.email" label="البريد الإلكتروني" type="email" />
            <AppInput v-model="profileForm.phone" label="رقم الجوال" />

            <div class="pt-2">
              <AppButton type="submit" variant="primary" size="md">
                حفظ التعديلات
              </AppButton>
            </div>
          </form>
        </section>

      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useCartStore } from '@/stores/cart';
import { dummyProducts } from '@/data/dummyData';
import AppBadge from '@/components/common/AppBadge.vue';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';

const router = useRouter();
const authStore = useAuthStore();
const cartStore = useCartStore();

const activeTab = ref('orders');

const profileForm = ref({
  name: authStore.user?.name || '',
  email: authStore.user?.email || '',
  phone: authStore.user?.phone || ''
});

const userInitials = computed(() => {
  return authStore.user?.name ? authStore.user.name.charAt(0) : 'ز';
});

// بيانات دمية لسجل الطلبات السابقة
const pastOrders = ref([
  {
    id: 'ORD-739182',
    date: '02 نوفمبر 2026',
    status: 'delivered',
    total: 84.50,
    itemsCount: 3,
    itemsSummary: 'تفاح أحمر سكري، حليب بقري طازج، خبز التوست'
  },
  {
    id: 'ORD-621890',
    date: '28 أكتوبر 2026',
    status: 'delivered',
    total: 112.00,
    itemsCount: 4,
    itemsSummary: 'صدور دجاج مبردة، عصير برتقال طبيعي، طماطم بلدي'
  }
]);

const getStatusLabel = (status) => {
  const map = {
    received: 'تم الاستلام',
    processing: 'قيد التجهيز',
    on_the_way: 'في الطريق',
    delivered: 'تم التسليم',
    cancelled: 'ملغى'
  };
  return map[status] || status;
};

const getStatusBadgeVariant = (status) => {
  if (status === 'delivered') return 'success';
  if (status === 'cancelled') return 'danger';
  return 'primary';
};

// إعادة الطلب بنقرة واحدة (FR-1.5)
const reorder = (order) => {
  // إضافة بعض المنتجات المتاحة فوراً للسلة
  cartStore.addToCart(dummyProducts[0], 2);
  cartStore.addToCart(dummyProducts[1], 1);
  cartStore.toggleDrawer(true);
};

const updateProfile = () => {
  if (authStore.user) {
    authStore.user.name = profileForm.value.name;
    authStore.user.email = profileForm.value.email;
    authStore.user.phone = profileForm.value.phone;
    alert('تم تحديث البيانات بنجاح!');
  }
};

const handleLogout = () => {
  authStore.logout();
  router.push('/login');
};
</script>