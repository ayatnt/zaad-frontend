<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <!-- رسالة النجاح والتهنئة -->
    <div class="text-center space-y-3 mb-10">
      <div class="w-16 h-16 bg-green-100 text-success rounded-full flex items-center justify-center text-3xl mx-auto shadow-sm">
        ✓
      </div>
      <h1 class="text-3xl font-black text-dark">تم استلام طلبك بنجاح!</h1>
      <p class="text-gray-500 text-sm">
        رقم الطلب الخاص بك هو <strong class="text-primary font-mono text-base">{{ orderId }}</strong>
      </p>
      <p class="text-xs text-gray-400">
        تم إرسال الفاتورة وتفاصيل الطلب إلى بريدك الإلكتروني المسجل.
      </p>
    </div>

    <!-- مؤشر تتبع مراحل الطلب (FR-5.1 Order Stepper) -->
    <article class="bg-white p-6 sm:p-8 rounded-2xl border border-border shadow-sm mb-8">
      <h2 class="text-base font-bold text-dark mb-6 text-start">حالة الطلب الحالية:</h2>

      <div class="relative flex items-center justify-between max-w-2xl mx-auto">
        <!-- شريط التقدم الخلفي -->
        <div class="absolute top-1/2 -translate-y-1/2 start-6 end-6 h-1 bg-gray-200 -z-0">
          <div class="h-full bg-success transition-all duration-700" :style="{ width: progressPercentage }"></div>
        </div>

        <!-- المراحل الخمس -->
        <div
          v-for="(step, index) in steps"
          :key="step.key"
          class="relative z-10 flex flex-col items-center"
        >
          <div
            :class="[
              'w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-colors duration-300',
              index <= currentStepIndex
                ? 'bg-success text-white ring-4 ring-green-100'
                : 'bg-white border-2 border-gray-300 text-gray-400'
            ]"
          >
            <span v-if="index < currentStepIndex">✓</span>
            <span v-else>{{ index + 1 }}</span>
          </div>
          <span
            :class="[
              'text-xs font-semibold mt-2 whitespace-nowrap',
              index <= currentStepIndex ? 'text-dark' : 'text-gray-400'
            ]"
          >
            {{ step.label }}
          </span>
        </div>
      </div>

      <!-- محاكاة تحريك حالة الطلب للتجربة -->
      <div class="mt-8 pt-4 border-t border-gray-100 flex items-center justify-center gap-3">
        <span class="text-xs text-gray-400">محاكاة تقدم الحالة (Demo):</span>
        <button
          type="button"
          class="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-lg font-medium transition"
          :disabled="currentStepIndex >= steps.length - 1"
          @click="currentStepIndex++"
        >
          المرحلة التالية ➔
        </button>
        <button
          type="button"
          class="text-xs text-danger hover:underline"
          @click="currentStepIndex = 0"
        >
          إعادة تعيين
        </button>
      </div>
    </article>

    <!-- بطاقة تفاصيل الفاتورة -->
    <article class="bg-white p-6 sm:p-8 rounded-2xl border border-border shadow-sm text-start space-y-4">
      <div class="flex justify-between items-center pb-4 border-b border-gray-100">
        <h3 class="font-bold text-dark text-base">تفاصيل الفاتورة الضريبية المبسطة</h3>
        <AppBadge variant="success">مدفوع إلكترونياً</AppBadge>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs py-2">
        <div>
          <span class="text-gray-400 block mb-1">تاريخ الطلب:</span>
          <span class="font-bold text-dark">{{ orderDate }}</span>
        </div>
        <div>
          <span class="text-gray-400 block mb-1">طريقة الدفع:</span>
          <span class="font-bold text-dark">بطاقة مدى / ائتمانية</span>
        </div>
        <div>
          <span class="text-gray-400 block mb-1">العنوان:</span>
          <span class="font-bold text-dark">حي الملقا - الرياض</span>
        </div>
        <div>
          <span class="text-gray-400 block mb-1">وقت التوصيل المتوقع:</span>
          <span class="font-bold text-dark">اليوم (9:00 ص - 12:00 م)</span>
        </div>
      </div>

      <!-- أزرار الإجراءات -->
      <div class="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-100">
        <router-link to="/" class="flex-grow">
          <AppButton variant="primary" size="md" class="w-full">
            مواصلة التسوق
          </AppButton>
        </router-link>
        <button
          type="button"
          class="px-5 py-2.5 border border-border rounded-xl text-sm font-semibold hover:bg-gray-50 transition"
          @click="printInvoice"
        >
          🖨️ طباعة الفاتورة
        </button>
      </div>
    </article>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import AppBadge from '@/components/common/AppBadge.vue';
import AppButton from '@/components/common/AppButton.vue';

const route = useRoute();
const orderId = ref(route.params.id || 'ORD-984213');
const orderDate = new Date().toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' });

// حالات الطلب الخمس من SRS (FR-5.1)
const steps = [
  { key: 'received', label: 'تم الاستلام' },
  { key: 'processing', label: 'قيد التجهيز' },
  { key: 'on_the_way', label: 'في الطريق' },
  { key: 'delivered', label: 'تم التسليم' }
];

const currentStepIndex = ref(1); // يبدأ من "قيد التجهيز" كمثال واقعي

const progressPercentage = computed(() => {
  return `${(currentStepIndex.value / (steps.length - 1)) * 100}%`;
});

const printInvoice = () => {
  window.print();
};
</script>