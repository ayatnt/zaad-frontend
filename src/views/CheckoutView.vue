<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <h1 class="text-2xl md:text-3xl font-black text-dark mb-8 text-start">إتمام الطلب والدفع</h1>

    <!-- تنبيه إذا كانت السلة فارغة -->
    <div v-if="cartStore.items.length === 0" class="bg-white rounded-3xl p-12 text-center border border-border shadow-sm max-w-lg mx-auto">
      <span class="text-6xl mb-4 block">🛒</span>
      <h2 class="text-xl font-bold text-dark mb-2">سلتك فارغة</h2>
      <p class="text-gray-500 text-sm mb-6">لا يمكنك إتمام الطلب بدون منتجات في السلة.</p>
      <router-link to="/">
        <AppButton variant="primary-light">العودة للتسوق</AppButton>
      </router-link>
    </div>

    <!-- نموذج إتمام الطلب -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <!-- خطوات الطلب (الجانب الأيمن) -->
      <section class="lg:col-span-8 space-y-6 text-start">
        
        <!-- 1. عنوان التوصيل (FR-4.1) -->
        <article class="bg-white p-6 rounded-2xl border border-border shadow-sm">
          <div class="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
            <div class="flex items-center gap-2">
              <span class="w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>
              <h2 class="font-bold text-dark text-base">عنوان التوصيل</h2>
            </div>
            <button
              type="button"
              class="text-xs text-primary-light font-bold hover:underline"
              @click="showAddAddress = !showAddAddress"
            >
              {{ showAddAddress ? 'إلغاء' : '+ إضافة عنوان جديد' }}
            </button>
          </div>

          <!-- قائمة العناوين المحفوظة للمستخدم -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <label
              v-for="addr in authStore.user.addresses"
              :key="addr.id"
              :class="[
                'border rounded-xl p-4 cursor-pointer transition block relative',
                selectedAddressId === addr.id ? 'border-primary bg-blue-50/40 ring-1 ring-primary' : 'border-border hover:bg-gray-50'
              ]"
            >
              <input
                v-model="selectedAddressId"
                type="radio"
                name="address"
                :value="addr.id"
                class="sr-only"
              />
              <div class="flex items-center justify-between mb-1">
                <span class="font-bold text-sm text-dark">{{ addr.district }}</span>
                <span v-if="addr.is_default" class="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-semibold">افتراضي</span>
              </div>
              <p class="text-xs text-gray-500 mb-1">{{ addr.city }} - {{ addr.street }}</p>
              <p class="text-xs text-gray-400">{{ addr.notes }}</p>
            </label>
          </div>

          <!-- نموذج سريع لإضافة عنوان جديد -->
          <div v-if="showAddAddress" class="p-4 bg-surface rounded-xl border border-border space-y-3 mt-4">
            <h3 class="text-xs font-bold text-dark">تفاصيل العنوان الجديد:</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <AppInput v-model="newAddress.city" label="المدينة" placeholder="مثال: الرياض" />
              <AppInput v-model="newAddress.district" label="الحي" placeholder="مثال: حي الياسمين" />
            </div>
            <AppInput v-model="newAddress.street" label="الشارع" placeholder="مثال: طريق الملك فهد" />
            <AppInput v-model="newAddress.notes" label="ملاحظات وتفاصيل الشقة" placeholder="رقم المبنى والدور" />
            <AppButton size="sm" variant="primary" @click="saveAddress">حفظ العنوان</AppButton>
          </div>
        </article>

        <!-- 2. موعد ونافذة التوصيل (FR-4.1) -->
        <article class="bg-white p-6 rounded-2xl border border-border shadow-sm">
          <div class="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
            <span class="w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">2</span>
            <h2 class="font-bold text-dark text-base">نافذة التوصيل المفضلة</h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label
              v-for="slot in deliverySlots"
              :key="slot.id"
              :class="[
                'border rounded-xl p-3.5 cursor-pointer text-center transition block',
                selectedSlot === slot.id ? 'border-primary bg-blue-50/40 ring-1 ring-primary font-bold text-primary' : 'border-border text-gray-600 hover:bg-gray-50 text-sm'
              ]"
            >
              <input
                v-model="selectedSlot"
                type="radio"
                name="deliverySlot"
                :value="slot.id"
                class="sr-only"
              />
              <span class="text-sm">{{ slot.label }}</span>
            </label>
          </div>
        </article>

        <!-- 3. طريقة الدفع (FR-4.2 إلى FR-4.5) -->
        <article class="bg-white p-6 rounded-2xl border border-border shadow-sm">
          <div class="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
            <div class="flex items-center gap-2">
              <span class="w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">3</span>
              <h2 class="font-bold text-dark text-base">طريقة الدفع</h2>
            </div>
            <div class="flex items-center gap-1 text-xs text-gray-400">
              <span>🔒 تشفير 256-bit آمن</span>
            </div>
          </div>

          <div class="space-y-3 mb-6">
            <!-- البطاقات الائتمانية ومدى -->
            <label
              :class="[
                'border rounded-xl p-4 flex items-center justify-between cursor-pointer transition',
                paymentMethod === 'card' ? 'border-primary bg-blue-50/40 ring-1 ring-primary' : 'border-border'
              ]"
            >
              <div class="flex items-center gap-3">
                <input v-model="paymentMethod" type="radio" value="card" class="text-primary focus:ring-primary" />
                <div>
                  <span class="font-bold text-sm text-dark block">بطاقة بنكية (مدى / Visa / Mastercard)</span>
                  <span class="text-xs text-gray-500">معالجة فورية آمنة مع دعم 3D Secure</span>
                </div>
              </div>
              <div class="flex gap-1 text-lg">💳 💳</div>
            </label>

            <!-- محفظة Apple Pay -->
            <label
              :class="[
                'border rounded-xl p-4 flex items-center justify-between cursor-pointer transition',
                paymentMethod === 'apple_pay' ? 'border-primary bg-blue-50/40 ring-1 ring-primary' : 'border-border'
              ]"
            >
              <div class="flex items-center gap-3">
                <input v-model="paymentMethod" type="radio" value="apple_pay" class="text-primary focus:ring-primary" />
                <div>
                  <span class="font-bold text-sm text-dark block">Apple Pay</span>
                  <span class="text-xs text-gray-500">ادفع بلمسة زر واحدة عبر أجهزتك</span>
                </div>
              </div>
              <span class="text-xl">🍏</span>
            </label>

            <!-- الدفع عند الاستلام -->
            <label
              :class="[
                'border rounded-xl p-4 flex items-center justify-between cursor-pointer transition',
                paymentMethod === 'cod' ? 'border-primary bg-blue-50/40 ring-1 ring-primary' : 'border-border'
              ]"
            >
              <div class="flex items-center gap-3">
                <input v-model="paymentMethod" type="radio" value="cod" class="text-primary focus:ring-primary" />
                <div>
                  <span class="font-bold text-sm text-dark block">الدفع عند الاستلام (نقداً أو شبكة)</span>
                  <span class="text-xs text-gray-500">الدفع عند باب المنزل لمندوب التوصيل</span>
                </div>
              </div>
              <span class="text-xl">💵</span>
            </label>
          </div>

          <!-- حقول محاكاة بيانات البطاقة عند اختيار البطاقة البنكية -->
          <div v-if="paymentMethod === 'card'" class="p-4 bg-surface rounded-xl border border-border space-y-4">
            <AppInput
              v-model="cardForm.number"
              label="رقم البطاقة"
              placeholder="0000 0000 0000 0000"
              maxlength="19"
              required
            />
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <AppInput
                v-model="cardForm.expiry"
                label="تاريخ الانتهاء"
                placeholder="MM/YY"
                maxlength="5"
                required
              />
              <AppInput
                v-model="cardForm.cvv"
                label="رمز الأمان (CVV)"
                placeholder="123"
                type="password"
                maxlength="3"
                required
              />
            </div>
            <AppInput
              v-model="cardForm.holder"
              label="الاسم المدون على البطاقة"
              placeholder="الاسم كما يظهر على البطاقة"
              required
            />
          </div>
        </article>
      </section>

      <!-- ملخص الطلب والأسعار (الجانب الأيسر) (FR-4.6) -->
      <aside class="lg:col-span-4 bg-white p-6 rounded-2xl border border-border shadow-sm sticky top-24 text-start space-y-6">
        <h2 class="font-bold text-dark text-lg pb-3 border-b border-gray-100">ملخص الطلب</h2>

        <!-- قائمة مختصرة للمنتجات بالسلة -->
        <div class="max-h-48 overflow-y-auto space-y-3 pe-1">
          <div
            v-for="item in cartStore.items"
            :key="item.product.id"
            class="flex items-center justify-between text-xs"
          >
            <div class="flex items-center gap-2 truncate">
              <span class="font-bold text-gray-500">{{ item.quantity }}x</span>
              <span class="truncate text-dark">{{ item.product.name }}</span>
            </div>
            <span class="font-bold text-dark flex-shrink-0">{{ (item.product.price * item.quantity).toFixed(2) }} ر.س</span>
          </div>
        </div>

        <!-- إدخال كود الخصم (FR-3.5) -->
        <div class="pt-2 border-t border-gray-100">
          <div v-if="!cartStore.appliedCoupon" class="flex gap-2">
            <AppInput
              v-model="couponCode"
              placeholder="أدخل كود الخصم (مثل ZAAD10)"
              class="flex-grow"
              :error="couponError"
            />
            <AppButton
              variant="outline"
              size="md"
              :loading="couponLoading"
              @click="applyCoupon"
            >
              تطبيق
            </AppButton>
          </div>
          <div v-else class="flex items-center justify-between p-2.5 bg-green-50 border border-green-200 rounded-xl text-xs text-success font-bold">
            <span>✓ تم تفعيل القسيمة ({{ cartStore.appliedCoupon.code }})</span>
            <button type="button" class="text-danger hover:underline" @click="cartStore.removeCoupon">إزالة</button>
          </div>
        </div>

        <!-- الحسابات المالية الدقيقة (FR-3.2) -->
        <div class="space-y-2.5 text-xs text-gray-600 pt-2 border-t border-gray-100">
          <div class="flex justify-between">
            <span>المجموع الفرعي:</span>
            <span class="font-bold text-dark">{{ cartStore.subtotal.toFixed(2) }} ر.س</span>
          </div>

          <div v-if="cartStore.discountAmount > 0" class="flex justify-between text-accent font-bold">
            <span>الخصم المطبق:</span>
            <span>- {{ cartStore.discountAmount.toFixed(2) }} ر.س</span>
          </div>

          <div class="flex justify-between">
            <span>رسوم التوصيل:</span>
            <span class="font-bold text-dark">{{ cartStore.deliveryFee.toFixed(2) }} ر.س</span>
          </div>

          <div class="flex justify-between">
            <span>ضريبة القيمة المضافة (15%):</span>
            <span class="font-bold text-dark">{{ cartStore.taxAmount.toFixed(2) }} ر.س</span>
          </div>

          <div class="flex justify-between text-base font-black text-primary pt-3 border-t border-gray-200">
            <span>المجموع الإجمالي:</span>
            <span>{{ cartStore.finalTotal.toFixed(2) }} ر.س</span>
          </div>
        </div>

        <!-- زر التأكيد النهائي -->
        <AppButton
          variant="success"
          size="lg"
          class="w-full shadow-lg"
          :loading="isSubmitting"
          @click="submitOrder"
        >
          تأكيد الطلب والدفع ({{ cartStore.finalTotal.toFixed(2) }} ر.س)
        </AppButton>

        <p class="text-[11px] text-gray-400 text-center">
          بالضغط على تأكيد الطلب، فإنك توافق على شروط الخدمة وسياسة الاسترجاع في زاد.
        </p>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '@/stores/cart';
import { useAuthStore } from '@/stores/auth';
import { deliverySlots } from '@/data/dummyData';
import { mockApi } from '@/services/mockService';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';

const router = useRouter();
const cartStore = useCartStore();
const authStore = useAuthStore();

const selectedAddressId = ref(authStore.user.addresses[0]?.id || 1);
const selectedSlot = ref('morning');
const paymentMethod = ref('card');

const couponCode = ref('');
const couponError = ref('');
const couponLoading = ref(false);

const isSubmitting = ref(false);
const showAddAddress = ref(false);

const newAddress = ref({
  city: '',
  district: '',
  street: '',
  notes: ''
});

const cardForm = ref({
  number: '4111 2222 3333 4444',
  expiry: '12/28',
  cvv: '888',
  holder: 'أحمد محمود'
});

const saveAddress = () => {
  if (newAddress.value.city && newAddress.value.district) {
    authStore.addAddress({ ...newAddress.value });
    selectedAddressId.value = authStore.user.addresses[authStore.user.addresses.length - 1].id;
    showAddAddress.value = false;
    newAddress.value = { city: '', district: '', street: '', notes: '' };
  } else {
    alert('يرجى ملء المدينة والحي على الأقل');
  }
};

const applyCoupon = async () => {
  if (!couponCode.value.trim()) return;
  couponError.value = '';
  couponLoading.value = true;
  try {
    await cartStore.applyCoupon(couponCode.value);
    couponCode.value = '';
  } catch (err) {
    couponError.value = err.message;
  } finally {
    couponLoading.value = false;
  }
};

const submitOrder = async () => {
  if (cartStore.items.length === 0) return;

  isSubmitting.value = true;
  try {
    const orderPayload = {
      items: cartStore.items,
      subtotal: cartStore.subtotal,
      discount: cartStore.discountAmount,
      tax: cartStore.taxAmount,
      delivery_fee: cartStore.deliveryFee,
      total: cartStore.finalTotal,
      address_id: selectedAddressId.value,
      delivery_slot: selectedSlot.value,
      payment_method: paymentMethod.value,
    };

    const res = await mockApi.createOrder(orderPayload);
    // حفظ الطلب في الجلسة أو التحويل إلى صفحة النجاح
    const createdOrder = res.data;
    cartStore.clearCart();
    router.push({
      name: 'order-success',
      params: { id: createdOrder.id },
      state: { order: JSON.stringify(createdOrder) }
    });
  } catch (err) {
    alert('تعذر إتمام الدفع: ' + err.message);
  } finally {
    isSubmitting.value = false;
  }
};
</script>