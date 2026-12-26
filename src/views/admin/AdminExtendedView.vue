<template>
  <div class="space-y-8 text-start">
    
    <!-- قسم إدارة العروض والقسائم الترويجية (FR-6.4) -->
    <section class="bg-white rounded-3xl border border-border p-6 shadow-sm">
      <div class="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
        <div>
          <h2 class="text-xl font-bold text-dark">إدارة العروض والقسائم (Coupons)</h2>
          <p class="text-xs text-gray-500 mt-1">إنشاء أكواد الخصم وتحديد نسب التخفيض والحدود الدنيا</p>
        </div>
        <AppButton variant="success" size="sm" @click="showAddCouponModal = true">
          + إنشاء قسيمة جديدة
        </AppButton>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-surface text-gray-500 text-xs border-b border-border">
            <tr>
              <th class="p-3">كود الخصم</th>
              <th class="p-3">نوع الخصم</th>
              <th class="p-3">القيمة</th>
              <th class="p-3">الحد الأدنى للطلب</th>
              <th class="p-3 text-center">إجراءات</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr v-for="coupon in coupons" :key="coupon.code">
              <td class="p-3 font-mono font-bold text-primary">{{ coupon.code }}</td>
              <td class="p-3 text-xs">{{ coupon.type === 'percentage' ? 'نسبة مئوية' : 'مبلغ ثابت' }}</td>
              <td class="p-3 font-bold text-dark">{{ coupon.type === 'percentage' ? coupon.value + '%' : coupon.value + ' ر.س' }}</td>
              <td class="p-3 text-gray-500">{{ coupon.min_total }} ر.س</td>
              <td class="p-3 text-center">
                <button type="button" class="text-xs text-danger font-semibold hover:underline" @click="deleteCoupon(coupon.code)">
                  حذف
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- قسم إدارة المستخدمين والصلاحيات (FR-6.5) -->
    <section class="bg-white rounded-3xl border border-border p-6 shadow-sm">
      <div class="pb-4 border-b border-gray-100 mb-6">
        <h2 class="text-xl font-bold text-dark">المستخدمون والصلاحيات (RBAC)</h2>
        <p class="text-xs text-gray-500 mt-1">تحديد أدوار الموظفين والعملاء (مدير، مشرف مخزون، مندوب توصيل)</p>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-surface text-gray-500 text-xs border-b border-border">
            <tr>
              <th class="p-3">المستخدم</th>
              <th class="p-3">البريد الإلكتروني</th>
              <th class="p-3">الدور / الصلاحية</th>
              <th class="p-3">تعديل الصلاحية</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr v-for="user in systemUsers" :key="user.id">
              <td class="p-3 font-bold text-dark">{{ user.name }}</td>
              <td class="p-3 text-xs text-gray-500">{{ user.email }}</td>
              <td class="p-3">
                <AppBadge :variant="user.role === 'admin' ? 'primary' : 'gray'">
                  {{ roleLabels[user.role] }}
                </AppBadge>
              </td>
              <td class="p-3">
                <select
                  v-model="user.role"
                  class="bg-surface border border-border text-xs rounded-lg px-2 py-1"
                >
                  <option value="customer">عميل</option>
                  <option value="delivery">مشرف مخزون / توصيل</option>
                  <option value="admin">مدير متجر</option>
                </select>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- قسم إدارة مناطق ورسوم التوصيل (FR-6.7) -->
    <section class="bg-white rounded-3xl border border-border p-6 shadow-sm">
      <div class="pb-4 border-b border-gray-100 mb-6">
        <h2 class="text-xl font-bold text-dark">مناطق التوصيل ورسوم الشحن</h2>
        <p class="text-xs text-gray-500 mt-1">إعداد النطاقات الجغرافية المخدومة وتكلفة التوصيل لكل حي</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <article
          v-for="zone in deliveryZones"
          :key="zone.id"
          class="border border-border p-4 rounded-2xl bg-surface"
        >
          <div class="flex justify-between items-start mb-2">
            <h3 class="font-bold text-dark text-sm">{{ zone.city }} - {{ zone.district }}</h3>
            <AppBadge variant="success">نشط</AppBadge>
          </div>
          <p class="text-xs text-gray-500 mb-3">وقت الوصول المتوقع: {{ zone.estimatedTime }}</p>
          <div class="flex items-center justify-between text-xs pt-2 border-t border-gray-200">
            <span class="text-gray-600">رسوم التوصيل:</span>
            <span class="font-black text-primary text-sm">{{ zone.fee.toFixed(2) }} ر.س</span>
          </div>
        </article>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref } from 'vue';
import { dummyCoupons } from '@/data/dummyData';
import AppBadge from '@/components/common/AppBadge.vue';
import AppButton from '@/components/common/AppButton.vue';

const coupons = ref([...dummyCoupons]);

const deleteCoupon = (code) => {
  coupons.value = coupons.value.filter(c => c.code !== code);
};

const roleLabels = {
  admin: 'مدير المتجر',
  delivery: 'مشرف تشغيل وتوصيل',
  customer: 'عميل مسجل'
};

const systemUsers = ref([
  { id: 1, name: 'أحمد محمود', email: 'ahmed@example.com', role: 'customer' },
  { id: 2, name: 'سليمان خالد', email: 'admin@zaad.com', role: 'admin' },
  { id: 3, name: 'فيصل العتيبي', email: 'faisal@zaad.com', role: 'delivery' }
]);

const deliveryZones = ref([
  { id: 1, city: 'الرياض', district: 'شمال الرياض (الملقا، الياسمين، النرجس)', fee: 12.00, estimatedTime: '45 دقيقة' },
  { id: 2, city: 'الرياض', district: 'وسط الرياض (العليا، السليمانية)', fee: 15.00, estimatedTime: '60 دقيقة' },
  { id: 3, city: 'الرياض', district: 'غرب الرياض (الدرعية، حطين)', fee: 12.00, estimatedTime: '50 دقيقة' }
]);
</script>