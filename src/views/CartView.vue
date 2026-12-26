<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-start" dir="rtl">
    
    <!-- مسار التنقل التفاعلي Breadcrumb -->
    <nav class="flex items-center gap-2 text-xs text-gray-500 mb-6" aria-label="Breadcrumb">
      <router-link to="/" class="hover:text-primary transition">الرئيسية</router-link>
      <span>/</span>
      <span class="text-dark font-medium">سلة التسوق</span>
    </nav>

    <div class="flex items-center justify-between pb-4 border-b border-border mb-6">
      <h1 class="text-2xl md:text-3xl font-black text-dark">
        سلة المشتريات
        <span v-if="cartStore.items.length > 0" class="text-sm font-semibold text-gray-500 ms-2">
          ({{ cartStore.totalItemsCount }} منتجات)
        </span>
      </h1>
      <button
        v-if="cartStore.items.length > 0"
        type="button"
        class="text-xs text-danger font-semibold hover:underline flex items-center gap-1"
        @click="confirmClearCart"
      >
        <span>🗑️</span>
        <span>تفريغ السلة بالكامل</span>
      </button>
    </div>

    <!-- 1. حالة السلة الفارغة (Empty State) -->
    <div
      v-if="cartStore.items.length === 0"
      class="bg-white rounded-3xl p-12 text-center border border-border shadow-sm max-w-lg mx-auto my-12 space-y-4"
    >
      <div class="w-24 h-24 bg-surface rounded-full flex items-center justify-center text-5xl mx-auto">
        🧺
      </div>
      <h2 class="text-xl font-bold text-dark">سلتك لا تزال فارغة!</h2>
      <p class="text-gray-500 text-sm leading-relaxed">
        لم تقم بإضافة أي منتجات إلى سلتك بعد. استكشف الخضروات، الفواكه، والألبان الطازجة وابدأ التسوق الآن.
      </p>
      <div class="pt-2">
        <router-link to="/category">
          <AppButton variant="primary-light" size="lg">
            ابدأ التسوق وتصفح الأقسام
          </AppButton>
        </router-link>
      </div>
    </div>

    <!-- 2. جدول ومحتويات السلة -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      <!-- قائمة المنتجات (الجانب الأيمن) -->
      <section class="lg:col-span-8 bg-white rounded-3xl border border-border p-6 shadow-sm overflow-hidden">
        <div class="divide-y divide-gray-100">
          <article
            v-for="item in cartStore.items"
            :key="item.product.id"
            class="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <!-- معلومات المنتج والصورة -->
            <div class="flex items-center gap-4">
              <router-link :to="`/product/${item.product.id}`" class="flex-shrink-0">
                <img
                  :src="item.product.image"
                  :alt="item.product.name"
                  class="w-20 h-20 object-cover rounded-2xl border border-gray-100 hover:opacity-90 transition"
                />
              </router-link>
              <div>
                <router-link
                  :to="`/product/${item.product.id}`"
                  class="font-bold text-dark text-base hover:text-primary-light transition line-clamp-1"
                >
                  {{ item.product.name }}
                </router-link>
                <span class="text-xs text-gray-400 block mt-0.5">وحدة البيع: {{ item.product.unit }}</span>
                <span class="text-primary font-bold text-sm block mt-1">
                  {{ item.product.price.toFixed(2) }} ر.س
                </span>
              </div>
            </div>

            <!-- التحكم بالكمية وحساب الإجمالي وحذف الصنف -->
            <div class="flex items-center justify-between w-full sm:w-auto gap-6 pt-2 sm:pt-0 border-t sm:border-0 border-gray-50">
              <!-- أزرار تعديل الكمية (+ / -) -->
              <div class="flex items-center border border-border rounded-xl bg-surface p-1">
                <button
                  type="button"
                  class="w-8 h-8 rounded-lg bg-white border border-border flex items-center justify-center hover:bg-gray-100 font-bold transition text-dark"
                  title="إنقاص الكمية"
                  @click="cartStore.updateQuantity(item.product.id, item.quantity - 1)"
                >
                  -
                </button>
                <span class="w-10 text-center font-bold text-sm text-dark">{{ item.quantity }}</span>
                <button
                  type="button"
                  class="w-8 h-8 rounded-lg bg-white border border-border flex items-center justify-center hover:bg-gray-100 font-bold transition text-dark"
                  :disabled="item.quantity >= item.product.stock_qty"
                  title="زيادة الكمية"
                  @click="handleIncrease(item)"
                >
                  +
                </button>
              </div>

              <!-- إجمالي السعر للمنتج وزر الحذف -->
              <div class="text-end min-w-[90px]">
                <span class="text-base font-black text-dark block">
                  {{ (item.product.price * item.quantity).toFixed(2) }} ر.س
                </span>
                <button
                  type="button"
                  class="text-xs text-gray-400 hover:text-danger transition mt-1"
                  @click="cartStore.removeFromCart(item.product.id)"
                >
                  حذف المنتج
                </button>
              </div>
            </div>
          </article>
        </div>

        <div class="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>📦 يتم حساب رسوم التوصيل والخصومات في ملخص الطلب.</span>
          <router-link to="/category" class="text-primary font-bold hover:underline">
            ← إضافة المزيد من المنتجات
          </router-link>
        </div>
      </section>

      <!-- ملخص الدفع وكود الخصم (الجانب الأيسر) -->
      <aside class="lg:col-span-4 bg-white rounded-3xl border border-border p-6 shadow-sm space-y-5 sticky top-24">
        <h2 class="font-bold text-dark text-lg pb-3 border-b border-gray-100">ملخص السلة</h2>

        <!-- كود الخصم والقسائم (FR-3.5) -->
        <div>
          <div v-if="!cartStore.appliedCoupon" class="space-y-2">
            <label class="block text-xs font-bold text-dark">هل لديك كود خصم؟</label>
            <div class="flex gap-2">
              <input
                v-model="couponInput"
                type="text"
                placeholder="مثال: ZAAD10"
                class="w-full bg-surface border border-border rounded-xl px-3 py-2 text-xs uppercase font-mono tracking-wider focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <AppButton
                variant="outline"
                size="sm"
                :loading="couponLoading"
                @click="applyCoupon"
              >
                تطبيق
              </AppButton>
            </div>
            <p v-if="couponError" class="text-[11px] text-danger font-medium">{{ couponError }}</p>
          </div>

          <div
            v-else
            class="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-xl text-xs text-success font-bold"
          >
            <span>✓ تم تفعيل الكوبون ({{ cartStore.appliedCoupon.code }})</span>
            <button
              type="button"
              class="text-danger hover:underline text-xs"
              @click="cartStore.removeCoupon"
            >
              إلغاء
            </button>
          </div>
        </div>

        <!-- تفاصيل الحسابات المالية الدقيقة (FR-3.2) -->
        <div class="space-y-3 text-xs text-gray-600 pt-2 border-t border-gray-100">
          <div class="flex justify-between">
            <span>المجموع الفرعي:</span>
            <span class="font-bold text-dark">{{ cartStore.subtotal.toFixed(2) }} ر.س</span>
          </div>

          <div v-if="cartStore.discountAmount > 0" class="flex justify-between text-accent font-bold">
            <span>الخصم المطبق:</span>
            <span>- {{ cartStore.discountAmount.toFixed(2) }} ر.س</span>
          </div>

          <div class="flex justify-between">
            <span>رسوم التوصيل المقدرة:</span>
            <span class="font-bold text-dark">{{ cartStore.deliveryFee.toFixed(2) }} ر.س</span>
          </div>

          <div class="flex justify-between">
            <span>ضريبة القيمة المضافة (15%):</span>
            <span class="font-bold text-dark">{{ cartStore.taxAmount.toFixed(2) }} ر.س</span>
          </div>

          <div class="flex justify-between text-base font-black text-primary pt-3 border-t border-gray-100">
            <span>الإجمالي الكلي التقريبي:</span>
            <span>{{ cartStore.finalTotal.toFixed(2) }} ر.س</span>
          </div>
        </div>

        <!-- زر المتابعة لصفحة إتمام الطلب والدفع -->
        <router-link to="/checkout" class="block pt-2">
          <AppButton variant="success" size="lg" class="w-full shadow-md">
            الانتقال لإتمام الطلب ({{ cartStore.finalTotal.toFixed(2) }} ر.س)
          </AppButton>
        </router-link>

        <div class="text-[11px] text-gray-400 text-center flex items-center justify-center gap-1">
          <span>🔒</span>
          <span>معاملات إلكترونية مشفرة ومؤمنة بالكامل</span>
        </div>
      </aside>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useCartStore } from '@/stores/cart';
import AppButton from '@/components/common/AppButton.vue';

const cartStore = useCartStore();

const couponInput = ref('');
const couponError = ref('');
const couponLoading = ref(false);

const handleIncrease = (item) => {
  try {
    cartStore.updateQuantity(item.product.id, item.quantity + 1);
  } catch (err) {
    alert(err.message);
  }
};

const confirmClearCart = () => {
  if (confirm('هل أنت متأكد من رغبتك في تفريغ سلة التسوق؟')) {
    cartStore.clearCart();
  }
};

const applyCoupon = async () => {
  if (!couponInput.value.trim()) return;
  couponError.value = '';
  couponLoading.value = true;
  try {
    await cartStore.applyCoupon(couponInput.value);
    couponInput.value = '';
  } catch (err) {
    couponError.value = err.message;
  } finally {
    couponLoading.value = false;
  }
};
</script>