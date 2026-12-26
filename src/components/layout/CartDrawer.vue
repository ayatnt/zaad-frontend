<template>
  <div>
    <!-- الخلفية المعتمة Backdrop -->
    <transition
      enter-active-class="transition-opacity ease-linear duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity ease-linear duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="cartStore.isDrawerOpen"
        class="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
        @click="cartStore.toggleDrawer(false)"
      ></div>
    </transition>

    <!-- الدرج الجانبي Drawer -->
    <aside
      :class="[
        'fixed top-0 bottom-0 end-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out',
        cartStore.isDrawerOpen ? 'translate-x-0' : 'translate-x-full rtl:-translate-x-full'
      ]"
      aria-label="سلة التسوق"
    >
      <!-- ترويسة الدرج -->
      <div class="p-4 border-b border-border flex items-center justify-between bg-surface">
        <div class="flex items-center gap-2">
          <span class="text-xl">🛒</span>
          <h2 class="font-bold text-dark text-lg">سلة التسوق</h2>
          <span class="bg-primary/10 text-primary text-xs font-bold px-2 py-0.5 rounded-full">
            {{ cartStore.totalItemsCount }} منتجات
          </span>
        </div>
        <button
          type="button"
          class="p-2 text-gray-400 hover:text-dark rounded-lg transition"
          aria-label="إغلاق السلة"
          @click="cartStore.toggleDrawer(false)"
        >
          ✕
        </button>
      </div>

      <!-- محتويات السلة -->
      <div class="flex-grow overflow-y-auto p-4 space-y-4">
        <div v-if="cartStore.items.length === 0" class="h-full flex flex-col items-center justify-center text-center p-6">
          <span class="text-6xl mb-3">🧺</span>
          <p class="font-bold text-dark text-lg">سلتك فارغة حالياً</p>
          <p class="text-gray-500 text-sm mt-1 mb-6">ابدأ بالتسوق وأضف ألذ المنتجات الطازجة إلى سلتك.</p>
          <AppButton variant="primary-light" size="sm" @click="cartStore.toggleDrawer(false)">
            تصفح المنتجات
          </AppButton>
        </div>

        <article
          v-for="item in cartStore.items"
          :key="item.product.id"
          class="flex items-center gap-3 p-3 bg-white border border-border rounded-xl"
        >
          <img
            :src="item.product.image"
            :alt="item.product.name"
            class="w-16 h-16 object-cover rounded-lg border border-gray-100 flex-shrink-0"
          />
          <div class="flex-grow min-w-0">
            <h3 class="font-semibold text-dark text-sm truncate">{{ item.product.name }}</h3>
            <div class="text-primary font-bold text-sm mt-0.5">
              {{ item.product.price.toFixed(2) }} ر.س
            </div>
            <!-- محدد الكمية -->
            <div class="flex items-center gap-2 mt-2">
              <button
                type="button"
                class="w-6 h-6 border border-border rounded flex items-center justify-center hover:bg-gray-100 text-sm"
                @click="cartStore.updateQuantity(item.product.id, item.quantity - 1)"
              >
                -
              </button>
              <span class="text-xs font-bold w-6 text-center">{{ item.quantity }}</span>
              <button
                type="button"
                class="w-6 h-6 border border-border rounded flex items-center justify-center hover:bg-gray-100 text-sm"
                @click="cartStore.updateQuantity(item.product.id, item.quantity + 1)"
              >
                +
              </button>
            </div>
          </div>
          <button
            type="button"
            class="text-gray-400 hover:text-danger p-1 transition"
            title="حذف من السلة"
            @click="cartStore.removeFromCart(item.product.id)"
          >
            🗑
          </button>
        </article>
      </div>

      <!-- ملخص الدفع بالأسفل -->
      <div v-if="cartStore.items.length > 0" class="p-4 border-t border-border bg-surface space-y-3">
        <div class="flex justify-between text-sm text-gray-600">
          <span>المجموع الفرعي:</span>
          <span class="font-bold text-dark">{{ cartStore.subtotal.toFixed(2) }} ر.س</span>
        </div>
        <div class="flex justify-between text-xs text-gray-500">
          <span>شامل ضريبة القيمة المضافة ومصاريف التوصيل عند إتمام الطلب</span>
        </div>

        <router-link to="/checkout" @click="cartStore.toggleDrawer(false)">
          <AppButton variant="success" size="lg" class="w-full mt-2">
            متابعة إتمام الطلب ({{ cartStore.subtotal.toFixed(2) }} ر.س)
          </AppButton>
        </router-link>
      </div>
    </aside>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart';
import AppButton from '@/components/common/AppButton.vue';

const cartStore = useCartStore();
</script>