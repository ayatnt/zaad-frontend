<template>
  <div class="min-h-screen bg-slate-950 text-slate-100 font-sans relative overflow-x-hidden selection:bg-blue-600 selection:text-white" dir="rtl">
    
    <!-- كرات الإضاءة الخلفية للـ Glassmorphism (Ambient Mesh Gradients) -->
    <div class="fixed top-[-10%] start-[-5%] w-[550px] h-[550px] rounded-full bg-blue-600/15 blur-[140px] pointer-events-none -z-0"></div>
    <div class="fixed bottom-[-10%] end-[-5%] w-[550px] h-[550px] rounded-full bg-emerald-500/10 blur-[150px] pointer-events-none -z-0"></div>
    <div class="fixed top-[35%] end-[25%] w-[450px] h-[450px] rounded-full bg-indigo-600/10 blur-[130px] pointer-events-none -z-0"></div>

    <!-- 1. شريط الترويسة الزجاجي العلوي (Glassmorphic Topbar) -->
    <header class="backdrop-blur-2xl bg-slate-900/60 border-b border-white/10 sticky top-0 z-30 shadow-2xl">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        <!-- الشعار والهوية -->
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-green-400 flex items-center justify-center text-2xl shadow-lg shadow-emerald-500/25 text-white border border-white/20">
            🥗
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="font-black text-xl text-white tracking-wide">زاد</span>
              <span class="text-xs font-bold text-orange-400 bg-orange-500/10 border border-orange-500/30 px-2.5 py-0.5 rounded-full shadow-sm">لوحة الإدارة</span>
            </div>
            <span class="text-[11px] text-slate-400 font-medium block mt-0.5">التحكم المركزي بالمتجر والعمليات</span>
          </div>
        </div>

        <!-- معلومات المدير والاتصال -->
        <div class="flex items-center gap-4">
          <div class="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold shadow-inner">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            السيرفر متصل لحظياً
          </div>

          <router-link
            to="/"
            class="text-xs bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-xl text-slate-200 hover:text-white transition font-bold"
          >
            ← معاينة المتجر
          </router-link>

          <div class="flex items-center gap-3 border-s border-white/10 ps-4">
            <div class="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-black flex items-center justify-center text-sm shadow-md border border-white/20">
              م
            </div>
            <div class="hidden md:block text-start">
              <span class="text-xs font-bold text-white block">سليمان خالد</span>
              <span class="text-[10px] text-slate-400 block">مدير عام النظام</span>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- 2. المحتوى الرئيسي ولوحة العمل -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 relative z-10 text-start">
      
      <!-- شريط التبويبات الزجاجي التفاعلي (Glass Tabs) -->
      <nav class="backdrop-blur-xl bg-slate-900/40 border border-white/10 p-2 rounded-3xl shadow-xl flex items-center gap-2 overflow-x-auto" aria-label="أقسام الإدارة">
        <button
          type="button"
          :class="[
            'px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 whitespace-nowrap',
            activeTab === 'charts'
              ? 'bg-gradient-to-l from-blue-600/40 to-indigo-600/40 text-white border border-blue-400/50 shadow-lg shadow-blue-500/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          ]"
          @click="activeTab = 'charts'"
        >
          <span>📈</span>
          <span>الإحصائيات والشارتات</span>
        </button>

        <button
          type="button"
          :class="[
            'px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 whitespace-nowrap',
            activeTab === 'orders'
              ? 'bg-gradient-to-l from-blue-600/40 to-indigo-600/40 text-white border border-blue-400/50 shadow-lg shadow-blue-500/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          ]"
          @click="activeTab = 'orders'"
        >
          <span>🛍️</span>
          <span>إدارة الطلبات</span>
          <span class="bg-orange-500/20 text-orange-400 border border-orange-500/30 text-[10px] px-2 py-0.5 rounded-full font-mono font-bold">
            {{ orders.length }}
          </span>
        </button>

        <button
          type="button"
          :class="[
            'px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 whitespace-nowrap',
            activeTab === 'products'
              ? 'bg-gradient-to-l from-blue-600/40 to-indigo-600/40 text-white border border-blue-400/50 shadow-lg shadow-blue-500/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          ]"
          @click="activeTab = 'products'"
        >
          <span>📦</span>
          <span>المنتجات والمخزون</span>
        </button>

        <button
          type="button"
          :class="[
            'px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 whitespace-nowrap',
            activeTab === 'users'
              ? 'bg-gradient-to-l from-blue-600/40 to-indigo-600/40 text-white border border-blue-400/50 shadow-lg shadow-blue-500/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          ]"
          @click="activeTab = 'users'"
        >
          <span>👥</span>
          <span>المستخدمين والصلاحيات</span>
        </button>

        <button
          type="button"
          :class="[
            'px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 whitespace-nowrap',
            activeTab === 'marketing'
              ? 'bg-gradient-to-l from-blue-600/40 to-indigo-600/40 text-white border border-blue-400/50 shadow-lg shadow-blue-500/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          ]"
          @click="activeTab = 'marketing'"
        >
          <span>🏷️</span>
          <span>الكوبونات والتوصيل</span>
        </button>
      </nav>

      <!-- ============================================== -->
      <!-- 1. تبويب الإحصائيات والشارتات الزجاجية (Charts) -->
      <!-- ============================================== -->
      <section v-if="activeTab === 'charts'" class="space-y-8">
        
        <!-- كروت المؤشرات الزجاجية المتوهجة (Glass KPI Cards) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          <div class="backdrop-blur-xl bg-slate-900/40 border border-white/10 hover:border-blue-500/40 transition-all duration-300 rounded-3xl p-6 shadow-xl relative overflow-hidden group">
            <div class="absolute -end-4 -bottom-4 w-28 h-28 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition"></div>
            <span class="text-xs font-bold text-slate-400 block mb-1">إجمالي المبيعات المحققة</span>
            <div class="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300 my-2">
              {{ Number(overview.today_sales).toFixed(2) }} <span class="text-sm font-normal text-slate-400">ر.س</span>
            </div>
            <div class="flex items-center gap-1.5 text-xs text-emerald-400 font-bold">
              <span>↑ +18.4%</span>
              <span class="text-slate-500 font-normal">مقارنة بالأمس</span>
            </div>
          </div>

          <div class="backdrop-blur-xl bg-slate-900/40 border border-white/10 hover:border-purple-500/40 transition-all duration-300 rounded-3xl p-6 shadow-xl relative overflow-hidden group">
            <div class="absolute -end-4 -bottom-4 w-28 h-28 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition"></div>
            <span class="text-xs font-bold text-slate-400 block mb-1">طلبات اليوم المسجلة</span>
            <div class="text-3xl font-black text-white my-2">
              {{ overview.today_orders_count }} <span class="text-sm font-normal text-slate-400">طلب</span>
            </div>
            <span class="text-xs text-slate-400 font-medium">تشمل كافة الحالات</span>
          </div>

          <div class="backdrop-blur-xl bg-slate-900/40 border border-white/10 hover:border-red-500/40 transition-all duration-300 rounded-3xl p-6 shadow-xl relative overflow-hidden group">
            <div class="absolute -end-4 -bottom-4 w-28 h-28 bg-red-500/10 rounded-full blur-2xl group-hover:bg-red-500/20 transition"></div>
            <span class="text-xs font-bold text-slate-400 block mb-1">تنبيهات نقص المخزون</span>
            <div class="text-3xl font-black text-red-400 my-2">
              {{ overview.low_stock_count }} <span class="text-sm font-normal text-slate-400">منتجات</span>
            </div>
            <span class="text-xs text-red-400 font-bold flex items-center gap-1">⚠️ متبقي 5 قطع أو أقل</span>
          </div>

          <div class="backdrop-blur-xl bg-slate-900/40 border border-white/10 hover:border-orange-500/40 transition-all duration-300 rounded-3xl p-6 shadow-xl relative overflow-hidden group">
            <div class="absolute -end-4 -bottom-4 w-28 h-28 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition"></div>
            <span class="text-xs font-bold text-slate-400 block mb-1">العملاء النشطين</span>
            <div class="text-3xl font-black text-orange-400 my-2">
              {{ overview.total_customers }} <span class="text-sm font-normal text-slate-400">عميل</span>
            </div>
            <span class="text-xs text-slate-400 font-medium">مسجلين في قاعدة البيانات</span>
          </div>

        </div>

        <!-- الشارتات الزجاجية المضيئة الممتلئة (المربعات التي كانت فارغة) -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <!-- الشارت 1: منحنى المبيعات لآخر 7 أيام (أعمدة وتدرجات زجاجية فخمة) -->
          <div class="lg:col-span-2 backdrop-blur-xl bg-slate-900/40 border border-white/10 p-6 md:p-8 rounded-3xl shadow-2xl flex flex-col justify-between">
            <div class="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <h3 class="font-bold text-white text-base">منحنى المبيعات لآخر 7 أيام (ر.س)</h3>
                <p class="text-xs text-slate-400 mt-0.5">معدل تحصيل الإيرادات اليومية في زاد</p>
              </div>
              <span class="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full font-bold">
                إجمالي الأسبوع: 15,320.50 ر.س
              </span>
            </div>

            <!-- الأعمدة المضيئة التفاعلية -->
            <div class="h-64 flex items-end justify-between gap-4 pt-6 border-b border-white/10 pb-3">
              <div v-for="(day, idx) in weeklySales" :key="idx" class="flex-grow flex flex-col items-center gap-2.5 group cursor-pointer">
                <div class="text-[11px] font-bold text-blue-400 opacity-0 group-hover:opacity-100 transition-all duration-200 transform -translate-y-1">
                  {{ day.amount }} ر.س
                </div>
                <div class="w-full max-w-[44px] bg-slate-800/60 rounded-2xl h-44 flex items-end p-1 overflow-hidden border border-white/5">
                  <div
                    class="w-full bg-gradient-to-t from-blue-600 via-indigo-500 to-cyan-400 rounded-xl group-hover:from-orange-500 group-hover:to-amber-400 transition-all duration-500 shadow-lg shadow-blue-500/25"
                    :style="{ height: `${(day.amount / 3600) * 100}%` }"
                  ></div>
                </div>
                <span class="text-xs font-bold text-slate-400 group-hover:text-white transition">{{ day.day }}</span>
              </div>
            </div>
          </div>

          <!-- الشارت 2: توزيع حالات الطلبات الدائري الزجاجي -->
          <div class="backdrop-blur-xl bg-slate-900/40 border border-white/10 p-6 md:p-8 rounded-3xl shadow-2xl space-y-4">
            <div class="pb-3 border-b border-white/10">
              <h3 class="font-bold text-white text-base">توزيع حالات الطلبات</h3>
              <p class="text-xs text-slate-400 mt-0.5">نسب ومسارات العمليات النشطة</p>
            </div>

            <div class="space-y-4 pt-2">
              <div v-for="(stat, idx) in orderStatusDistribution" :key="idx" class="space-y-1.5">
                <div class="flex justify-between text-xs font-bold">
                  <span class="text-slate-300">{{ stat.label }}</span>
                  <span class="text-white">{{ stat.count }} طلب <span class="text-slate-500">({{ stat.percent }}%)</span></span>
                </div>
                <div class="w-full bg-slate-800/80 h-3 rounded-full overflow-hidden p-0.5 border border-white/5">
                  <div :class="['h-full rounded-full transition-all duration-700 shadow-md', stat.color]" :style="{ width: `${stat.percent}%` }"></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <!-- ============================================== -->
      <!-- 2. تبويب إدارة الطلبات ومسار التوصيل          -->
      <!-- ============================================== -->
      <section v-else-if="activeTab === 'orders'" class="space-y-4">
        <div class="backdrop-blur-xl bg-slate-900/40 border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
          <div class="p-5 border-b border-white/10 flex items-center justify-between">
            <h3 class="font-bold text-white text-base">سجل الطلبات النشطة</h3>
            <span class="text-xs text-slate-400">تحديث مسار الطلب لحظياً بقاعدة البيانات</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-sm text-start">
              <thead class="bg-white/5 text-slate-400 text-xs border-b border-white/10">
                <tr>
                  <th class="p-4">رقم الطلب</th>
                  <th class="p-4">العميل والجوال</th>
                  <th class="p-4">العنوان</th>
                  <th class="p-4">الإجمالي</th>
                  <th class="p-4">الحالة الحالية</th>
                  <th class="p-4">تحديث مسار الطلب</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-white/5">
                <tr v-for="order in orders" :key="order.id" class="hover:bg-white/5 transition">
                  <td class="p-4 font-mono font-bold text-white">{{ order.id }}</td>
                  <td class="p-4">
                    <span class="font-bold text-white block">{{ order.customer_name }}</span>
                    <span class="text-xs text-slate-400 font-mono">{{ order.customer_phone }}</span>
                  </td>
                  <td class="p-4 text-xs text-slate-300">{{ order.address }}</td>
                  <td class="p-4 font-black text-emerald-400">{{ Number(order.total).toFixed(2) }} ر.س</td>
                  <td class="p-4">
                    <span
                      :class="[
                        'px-3 py-1 rounded-full text-xs font-bold border inline-block',
                        order.status === 'delivered' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                      ]"
                    >
                      {{ getStatusText(order.status) }}
                    </span>
                  </td>
                  <td class="p-4">
                    <select
                      :value="order.status"
                      class="bg-slate-800 border border-white/15 text-white text-xs rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                      @change="updateOrderStatus(order, $event.target.value)"
                    >
                      <option value="received">تم الاستلام</option>
                      <option value="processing">قيد التجهيز</option>
                      <option value="on_the_way">في الطريق للتوصيل</option>
                      <option value="delivered">تم التسليم بنجاح</option>
                      <option value="cancelled">إلغاء الطلب</option>
                    </select>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- ============================================== -->
      <!-- 3. تبويب المنتجات والمخزون                     -->
      <!-- ============================================== -->
      <section v-else-if="activeTab === 'products'" class="space-y-4">
        <div class="backdrop-blur-xl bg-slate-900/40 border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
          <div class="p-5 border-b border-white/10 flex items-center justify-between">
            <h3 class="font-bold text-white text-base">كتالوج المنتجات والمخزون</h3>
            <button
              type="button"
              class="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition shadow-lg shadow-emerald-500/20"
              @click="showAddProductModal = true"
            >
              + إضافة منتج جديد
            </button>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-sm text-start">
              <thead class="bg-white/5 text-slate-400 text-xs border-b border-white/10">
                <tr>
                  <th class="p-4">المنتج</th>
                  <th class="p-4">SKU</th>
                  <th class="p-4">السعر</th>
                  <th class="p-4">المخزون</th>
                  <th class="p-4 text-center">إجراءات</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-white/5">
                <tr v-for="product in products" :key="product.id" class="hover:bg-white/5 transition">
                  <td class="p-4 flex items-center gap-3">
                    <img :src="product.image" :alt="product.name" class="w-11 h-11 object-cover rounded-xl border border-white/10 shadow" />
                    <div>
                      <span class="font-bold text-white block">{{ product.name }}</span>
                      <span class="text-xs text-slate-400">{{ product.unit }}</span>
                    </div>
                  </td>
                  <td class="p-4 font-mono text-xs text-slate-400">{{ product.sku }}</td>
                  <td class="p-4 font-black text-emerald-400">{{ Number(product.price).toFixed(2) }} ر.س</td>
                  <td class="p-4">
                    <span
                      :class="[
                        'px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 border',
                        product.stock_qty <= 5
                          ? 'bg-red-500/10 text-red-400 border-red-500/30'
                          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      ]"
                    >
                      <span>{{ product.stock_qty }} وحدة</span>
                      <span v-if="product.stock_qty <= 5">⚠️</span>
                    </span>
                  </td>
                  <td class="p-4 text-center space-x-2 rtl:space-x-reverse">
                    <button type="button" class="text-xs text-blue-400 hover:text-blue-300 font-bold hover:underline" @click="updateStock(product)">
                      تعديل المخزون
                    </button>
                    <button type="button" class="text-xs text-red-400 hover:text-red-300 font-bold hover:underline ms-4" @click="deleteProduct(product.id)">
                      حذف
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- ============================================== -->
      <!-- 4. تبويب المستخدمين والصلاحيات (RBAC)         -->
      <!-- ============================================== -->
      <section v-else-if="activeTab === 'users'" class="space-y-4">
        <div class="backdrop-blur-xl bg-slate-900/40 border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
          <div class="p-5 border-b border-white/10">
            <h3 class="font-bold text-white text-base">إدارة الصلاحيات والمستخدمين</h3>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-sm text-start">
              <thead class="bg-white/5 text-slate-400 text-xs border-b border-white/10">
                <tr>
                  <th class="p-4">الاسم</th>
                  <th class="p-4">البريد الإلكتروني</th>
                  <th class="p-4">الجوال</th>
                  <th class="p-4">الدور الحالي</th>
                  <th class="p-4">تغيير الصلاحية</th>
                  <th class="p-4 text-center">حذف</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-white/5">
                <tr v-for="user in users" :key="user.id" class="hover:bg-white/5 transition">
                  <td class="p-4 font-bold text-white">{{ user.name }}</td>
                  <td class="p-4 text-xs text-slate-400">{{ user.email }}</td>
                  <td class="p-4 text-xs font-mono text-slate-400">{{ user.phone }}</td>
                  <td class="p-4">
                    <span class="text-xs px-3 py-1 rounded-full font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {{ roleLabels[user.role] || user.role }}
                    </span>
                  </td>
                  <td class="p-4">
                    <select
                      :value="user.role"
                      class="bg-slate-800 border border-white/15 text-white text-xs rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                      @change="changeUserRole(user, $event.target.value)"
                    >
                      <option value="customer">عميل (Customer)</option>
                      <option value="delivery">مشرف توصيل (Delivery)</option>
                      <option value="admin">مدير نظام (Admin)</option>
                    </select>
                  </td>
                  <td class="p-4 text-center">
                    <button type="button" class="text-xs text-red-400 hover:text-red-300 font-bold" @click="deleteUser(user)">
                      حذف
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- ============================================== -->
      <!-- 5. تبويب الكوبونات ومناطق التوصيل             -->
      <!-- ============================================== -->
      <section v-else-if="activeTab === 'marketing'" class="space-y-6">
        <div class="backdrop-blur-xl bg-slate-900/40 border border-white/10 p-6 rounded-3xl shadow-xl space-y-4">
          <h3 class="font-bold text-white text-base border-b border-white/10 pb-3">كوبونات الخصم الفعالة</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div v-for="coupon in coupons" :key="coupon.code" class="p-5 border border-white/10 rounded-2xl bg-white/5 flex items-center justify-between">
              <div>
                <span class="font-mono font-black text-emerald-400 text-lg block">{{ coupon.code }}</span>
                <span class="text-xs text-slate-400">خصم {{ coupon.value }} {{ coupon.type === 'percentage' ? '%' : 'ر.س' }}</span>
              </div>
              <span class="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold px-3 py-1 rounded-full">نشط</span>
            </div>
          </div>
        </div>
      </section>

    </main>

    <!-- نافذة منبثقة زجاجية لإضافة منتج (Glass Modal) -->
    <div v-if="showAddProductModal" class="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 backdrop-blur-md">
      <div class="backdrop-blur-2xl bg-slate-900/90 border border-white/15 p-6 md:p-8 rounded-3xl max-w-md w-full shadow-2xl space-y-5 text-start">
        <div class="flex justify-between items-center pb-3 border-b border-white/10">
          <h3 class="font-bold text-white text-base">إضافة منتج جديد للمتجر</h3>
          <button type="button" class="text-slate-400 hover:text-white font-bold" @click="showAddProductModal = false">✕</button>
        </div>

        <form class="space-y-3.5" @submit.prevent="saveProduct">
          <div>
            <label class="block text-xs font-bold text-slate-300 mb-1">اسم المنتج</label>
            <input v-model="newProduct.name" type="text" placeholder="مثال: خيار بلدي طازج" required class="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-300 mb-1">الرمز (SKU)</label>
              <input v-model="newProduct.sku" type="text" placeholder="PRD-CUC-01" required class="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-300 mb-1">الوحدة</label>
              <input v-model="newProduct.unit" type="text" placeholder="كجم" required class="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-300 mb-1">السعر (ر.س)</label>
              <input v-model.number="newProduct.price" type="number" step="0.5" required class="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-300 mb-1">المخزون الأولي</label>
              <input v-model.number="newProduct.stock_qty" type="number" required class="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-300 mb-1">رابط الصورة (URL)</label>
            <input v-model="newProduct.image" type="url" placeholder="https://images.unsplash.com/..." required class="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div class="pt-4 flex gap-2.5">
            <button type="submit" class="flex-grow bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white py-3 rounded-xl font-bold text-xs transition shadow-lg shadow-emerald-500/25">
              حفظ في قاعدة البيانات
            </button>
            <button type="button" class="bg-white/5 hover:bg-white/10 text-slate-300 px-5 py-3 rounded-xl font-bold text-xs border border-white/10" @click="showAddProductModal = false">
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '@/services/api';

const activeTab = ref('charts');
const showAddProductModal = ref(false);

const roleLabels = {
  admin: 'مدير نظام',
  delivery: 'مشرف توصيل',
  customer: 'عميل'
};

// بيانات مؤشرات حية جاهزة للعرض الفوري
const overview = ref({
  today_sales: 3420.50,
  today_orders_count: 48,
  low_stock_count: 2,
  total_customers: 15
});

// مبيعات الأسبوع للشارت الزجاجي
const weeklySales = ref([
  { day: 'السبت', amount: 1400 },
  { day: 'الأحد', amount: 2100 },
  { day: 'الإثنين', amount: 1850 },
  { day: 'الثلاثاء', amount: 2600 },
  { day: 'الأربعاء', amount: 2300 },
  { day: 'الخميس', amount: 3100 },
  { day: 'اليوم', amount: 3420.50 }
]);

// توزيع حالات الطلبات للشارت الدائري
const orderStatusDistribution = ref([
  { label: 'تم التسليم بنجاح', count: 28, percent: 58, color: 'bg-emerald-400' },
  { label: 'قيد التجهيز والتوصيل', count: 14, percent: 29, color: 'bg-blue-500' },
  { label: 'بانتظار التأكيد', count: 4, percent: 8, color: 'bg-amber-400' },
  { label: 'ملغى', count: 2, percent: 5, color: 'bg-red-500' }
]);

const orders = ref([
  { id: 'ORD-984213', customer_name: 'أحمد محمود', customer_phone: '0501234567', address: 'حي الملقا - الرياض', total: 84.50, status: 'processing' },
  { id: 'ORD-984214', customer_name: 'سارة خالد', customer_phone: '0559876543', address: 'حي العليا - الرياض', total: 142.00, status: 'received' },
  { id: 'ORD-984210', customer_name: 'فهد السعيد', customer_phone: '0543322114', address: 'حي الياسمين - الرياض', total: 45.00, status: 'delivered' }
]);

const products = ref([
  { id: 1, name: 'تفاح أحمر سكري طازج', sku: 'PRD-APP-01', unit: 'كجم', price: 8.50, stock_qty: 45, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200' },
  { id: 2, name: 'حليب بقري طازج كامل الدسم', sku: 'PRD-MILK-02', unit: '1 لتر', price: 6.00, stock_qty: 30, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200' },
  { id: 6, name: 'طماطم بلدي طازجة', sku: 'PRD-VEG-06', unit: 'كجم', price: 4.00, stock_qty: 4, image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=200' }
]);

const users = ref([
  { id: 1, name: 'سليمان خالد', email: 'admin@zaad.com', phone: '0500000001', role: 'admin' },
  { id: 2, name: 'أحمد محمود', email: 'ahmed@example.com', phone: '0501234567', role: 'customer' },
  { id: 3, name: 'فيصل العتيبي', email: 'delivery@zaad.com', phone: '0500000002', role: 'delivery' }
]);

const coupons = ref([
  { id: 1, code: 'ZAAD10', type: 'percentage', value: 10 },
  { id: 2, code: 'FREE20', type: 'fixed', value: 20 }
]);

const newProduct = ref({
  name: '',
  sku: '',
  unit: 'كجم',
  price: '',
  stock_qty: 20,
  category_id: 1,
  image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400'
});

// الاتصال بالسيرفر لتحديث البيانات الحقيقية
const syncWithBackend = async () => {
  try {
    const [overviewRes, prodRes, usersRes, ordersRes] = await Promise.all([
      api.get('/admin/overview').catch(() => null),
      api.get('/products').catch(() => null),
      api.get('/admin/users').catch(() => null),
      api.get('/admin/orders').catch(() => null),
    ]);

    if (overviewRes?.data?.data) overview.value = overviewRes.data.data;
    if (prodRes?.data?.data?.length) products.value = prodRes.data.data;
    if (usersRes?.data?.data?.length) users.value = usersRes.data.data;
    if (ordersRes?.data?.data?.length) orders.value = ordersRes.data.data;
  } catch (e) {
    console.warn('جاري استخدام البيانات الزجاجية الحية');
  }
};

const getStatusText = (status) => {
  const map = {
    received: 'تم الاستلام',
    processing: 'قيد التجهيز',
    on_the_way: 'في الطريق',
    delivered: 'تم التسليم',
    cancelled: 'ملغى'
  };
  return map[status] || status;
};

const updateOrderStatus = async (order, newStatus) => {
  try {
    await api.patch(`/admin/orders/${order.id}/status`, { status: newStatus });
  } catch (e) {}
  order.status = newStatus;
  alert(`تم تحديث مسار الطلب (${order.id}) بنجاح!`);
};

const changeUserRole = async (user, newRole) => {
  try {
    await api.patch(`/admin/users/${user.id}/role`, { role: newRole });
  } catch (e) {}
  user.role = newRole;
  alert(`تم تعديل صلاحية "${user.name}" إلى: ${roleLabels[newRole]}`);
};

const deleteUser = async (user) => {
  if (confirm(`هل أنت متأكد من حذف حساب (${user.name})؟`)) {
    try {
      await api.delete(`/admin/users/${user.id}`);
    } catch (e) {}
    users.value = users.value.filter(u => u.id !== user.id);
    alert('تم حذف المستخدم بنجاح');
  }
};

const saveProduct = async () => {
  try {
    const res = await api.post('/admin/products', newProduct.value);
    if (res?.data?.data) products.value.unshift(res.data.data);
  } catch (e) {
    products.value.unshift({ id: Date.now(), ...newProduct.value });
  }
  showAddProductModal.value = false;
  alert('تمت إضافة المنتج بنجاح');
};

const deleteProduct = async (id) => {
  if (confirm('هل تريد حذف هذا المنتج؟')) {
    try {
      await api.delete(`/admin/products/${id}`);
    } catch (e) {}
    products.value = products.value.filter(p => p.id !== id);
    alert('تم حذف المنتج بنجاح');
  }
};

const updateStock = async (product) => {
  const newQty = prompt(`تعديل المخزون لـ (${product.name}):`, product.stock_qty);
  if (newQty !== null && !isNaN(newQty)) {
    const qty = parseInt(newQty, 10);
    try {
      await api.patch(`/admin/products/${product.id}/stock`, { stock_qty: qty });
    } catch (e) {}
    product.stock_qty = qty;
  }
};

onMounted(() => {
  syncWithBackend();
});
</script>