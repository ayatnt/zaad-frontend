<template>
  <div class="min-h-screen bg-[#FBFBFC] text-slate-900 font-sans text-start selection:bg-emerald-600 selection:text-white space-y-20 pb-32">
    
    <!-- 1. البانر الرئيسي السينمائي الفاخر (Luxury Editorial Hero) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
      <div class="relative bg-gradient-to-br from-[#064e3b] via-[#022c22] to-[#041f18] rounded-[2.8rem] p-8 sm:p-14 lg:p-16 text-white overflow-hidden shadow-[0_25px_60px_-15px_rgba(6,78,59,0.3)] border border-emerald-500/20">
        
        <!-- إضاءات محيطية ناعمة (Ambient Glowing Orbs) -->
        <div class="absolute -top-32 -start-32 w-[450px] h-[450px] bg-emerald-500/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div class="absolute -bottom-32 -end-32 w-[450px] h-[450px] bg-amber-500/15 rounded-full blur-[130px] pointer-events-none"></div>
        <div class="absolute top-1/2 start-1/3 w-[300px] h-[300px] bg-teal-400/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          
          <div class="lg:col-span-7 space-y-7">
            <!-- شارة الفخامة الذهبية -->
            <div class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-xl border border-white/15 text-xs font-bold text-emerald-200 shadow-sm">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>مزارع مختارة بعناية فائقة</span>
              <span class="text-white/40">•</span>
              <span class="text-amber-300">طازجة 100%</span>
            </div>

            <h1 class="text-4xl sm:text-6xl font-black tracking-tight leading-[1.15]">
              أرقى مقاضي المنزل، <br />
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-200">
                منتقاة لك بحب
              </span>
              حتى باب بيتك
            </h1>

            <p class="text-slate-200/90 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
              نحن لا نوفر مجرد بقالة؛ بل نختار لك أفضل قطاف المزارع العضوية، وأجود اللحوم المبردة، والمخبوزات الساخنة لتصلك محفوظة بأعلى معايير التبريد العالمية.
            </p>

            <div class="pt-2 flex flex-wrap items-center gap-4">
              <router-link to="/category">
                <button
                  type="button"
                  class="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-black text-sm px-8 py-4 rounded-2xl shadow-xl shadow-emerald-950/40 hover:shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2"
                >
                  <span>استكشف المنتجات الفاخرة</span>
                  <span class="text-lg">←</span>
                </button>
              </router-link>

              <!-- كبسولة التوصيل السريع -->
              <div class="px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center gap-3 text-xs">
                <span class="text-xl">⚡</span>
                <div>
                  <span class="text-slate-300 block text-[11px]">متوسط وقت الوصول:</span>
                  <strong class="text-emerald-300 font-black text-xs">35 - 45 دقيقة فقط</strong>
                </div>
              </div>
            </div>

            <!-- أرقام الإنجاز الموثوقة -->
            <div class="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg">
              <div>
                <span class="text-2xl sm:text-3xl font-black text-white font-mono block">15K+</span>
                <span class="text-[11px] text-slate-300">عميل مميز</span>
              </div>
              <div>
                <span class="text-2xl sm:text-3xl font-black text-emerald-300 font-mono block">99.8%</span>
                <span class="text-[11px] text-slate-300">طزاجة مضمونة</span>
              </div>
              <div>
                <span class="text-2xl sm:text-3xl font-black text-amber-300 font-mono block">100%</span>
                <span class="text-[11px] text-slate-300">عضوي ومحلي</span>
              </div>
            </div>
          </div>

          <!-- الصورة السينمائية العائمة مع بطاقات الثقة الفاخرة -->
          <div class="lg:col-span-5 relative flex justify-center">
            <div class="relative w-full max-w-md group">
              
              <!-- بطاقة زجاجية عائمة علوية -->
              <div class="absolute -top-5 -start-5 z-20 bg-white/90 backdrop-blur-xl border border-white/80 p-4 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.15)] flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-xl">🌿</div>
                <div>
                  <span class="text-xs font-black text-slate-900 block leading-tight">عضوي ومفحوص</span>
                  <span class="text-[10px] text-emerald-700 font-bold">معايير جودة صارمة</span>
                </div>
              </div>

              <!-- صورة السلة الفاخرة -->
              <div class="rounded-[2.2rem] overflow-hidden border-2 border-white/15 shadow-2xl bg-emerald-950/40">
                <img
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80"
                  alt="مقاضي زاد الفاخرة"
                  class="w-full h-80 sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              <!-- بطاقة زجاجية عائمة سفلية -->
              <div class="absolute -bottom-5 -end-5 z-20 bg-white/90 backdrop-blur-xl border border-white/80 p-4 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.15)] flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-xl">❄️</div>
                <div>
                  <span class="text-xs font-black text-slate-900 block leading-tight">توصيل مبرد 100%</span>
                  <span class="text-[10px] text-blue-600 font-bold">بدرجة حرارة مثالية</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- 2. قصص التصنيفات الراقية (Luxury Category Stories) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between mb-8">
        <div>
          <span class="text-xs font-extrabold text-emerald-700 tracking-wider uppercase block mb-1">تسوق حسب القسم</span>
          <h2 class="text-2xl sm:text-3xl font-black text-slate-900">تشكيلاتنا المختارة</h2>
        </div>
        <router-link to="/category" class="text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 group">
          <span>عرض كل التصنيفات</span>
          <span class="transform group-hover:-translate-x-1 transition duration-200">←</span>
        </router-link>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 sm:gap-5">
        <router-link
          v-for="cat in categories"
          :key="cat.id"
          :to="`/category/${cat.slug}`"
          class="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_15px_35px_rgba(16,185,129,0.1)] hover:border-emerald-500/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center justify-center text-center group cursor-pointer"
        >
          <div class="w-16 h-16 rounded-2xl bg-slate-50 group-hover:bg-emerald-50 flex items-center justify-center text-3xl mb-3 transform group-hover:scale-115 transition duration-300 shadow-inner">
            {{ cat.icon }}
          </div>
          <h3 class="font-bold text-sm text-slate-900 group-hover:text-emerald-700 transition">{{ cat.name_ar }}</h3>
          <span class="text-[11px] text-slate-400 mt-1 font-medium">{{ cat.count }} صنف متوفر</span>
        </router-link>
      </div>
    </section>

    <!-- 3. قسم صيد اليوم وعروض التوفير الذهبية (Flash Sale with Golden Accents) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-[2.5rem] p-6 sm:p-10 shadow-[0_20px_50px_rgba(245,158,11,0.2)] text-white relative overflow-hidden">
        
        <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 relative z-10">
          <div>
            <div class="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-black mb-2">
              <span>🔥</span>
              <span>صيد اليوم والعروض الحصرية</span>
            </div>
            <h2 class="text-2xl sm:text-4xl font-black">عروض اليوم الذهبية</h2>
            <p class="text-xs text-amber-100 mt-1 font-medium">خصومات استثنائية تنتهي عند منتصف الليل</p>
          </div>

          <!-- العداد الزمني الفاخر -->
          <div class="bg-slate-950/40 backdrop-blur-xl border border-white/20 p-3 rounded-2xl flex items-center gap-3">
            <span class="text-xs font-bold text-amber-200">ينتهي العرض خلال:</span>
            <div class="flex items-center gap-1.5 font-mono">
              <div class="bg-white/10 px-2.5 py-1 rounded-xl text-center">
                <span class="text-base font-black">{{ countdown.hours }}</span>
                <span class="text-[9px] block text-amber-200">ساعة</span>
              </div>
              <span class="font-black text-amber-300">:</span>
              <div class="bg-white/10 px-2.5 py-1 rounded-xl text-center">
                <span class="text-base font-black">{{ countdown.minutes }}</span>
                <span class="text-[9px] block text-amber-200">دقيقة</span>
              </div>
              <span class="font-black text-amber-300">:</span>
              <div class="bg-white/10 px-2.5 py-1 rounded-xl text-center">
                <span class="text-base font-black text-emerald-300">{{ countdown.seconds }}</span>
                <span class="text-[9px] block text-amber-200">ثانية</span>
              </div>
            </div>
          </div>
        </div>

        <!-- شبكة المنتجات ذات الخصم الذهبي -->
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 text-slate-800 relative z-10">
          <ProductCard
            v-for="product in discountedProducts"
            :key="product.id"
            :product="product"
          />
        </div>
      </div>
    </section>

    <!-- 4. المنتجات الأكثر طلباً ومبيعاً (Bestsellers Grid) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between mb-8">
        <div>
          <span class="text-xs font-extrabold text-emerald-700 tracking-wider uppercase block mb-1">المفضلة لدى الجميع</span>
          <h2 class="text-2xl sm:text-3xl font-black text-slate-900">المنتجات الأكثر طلباً ⭐</h2>
        </div>
        <router-link to="/category" class="text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800">
          تصفح كافة الأصناف ←
        </router-link>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <ProductCard
          v-for="product in featuredProducts"
          :key="product.id"
          :product="product"
        />
      </div>
    </section>

    <!-- 5. شريط السلة العائم الفخم بأسلوب macOS Dock -->
    <transition
      enter-active-class="transition duration-400 ease-out"
      enter-from-class="transform translate-y-24 opacity-0 scale-95"
      enter-to-class="transform translate-y-0 opacity-100 scale-100"
      leave-active-class="transition duration-300 ease-in"
      leave-from-class="transform translate-y-0 opacity-100 scale-100"
      leave-to-class="transform translate-y-24 opacity-0 scale-95"
    >
      <div
        v-if="cartStore.totalItemsCount > 0"
        class="fixed bottom-6 start-4 end-4 sm:start-auto sm:end-8 sm:w-[420px] z-50 backdrop-blur-2xl bg-slate-900/90 border border-white/20 text-white p-4 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center justify-between gap-4"
      >
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-black text-xl shadow-lg shadow-emerald-500/30">
            🛒
          </div>
          <div>
            <span class="text-xs text-slate-300 block font-bold">{{ cartStore.totalItemsCount }} أصناف في السلة</span>
            <div class="text-base font-black text-emerald-400 font-mono">
              {{ cartStore.subtotal.toFixed(2) }} <span class="text-xs font-normal text-slate-300 font-sans">ر.س</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          class="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white px-6 py-3 rounded-2xl text-xs font-black shadow-lg shadow-emerald-500/25 transition active:scale-95"
          @click="cartStore.toggleDrawer(true)"
        >
          متابعة الطلب ←
        </button>
      </div>
    </transition>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { mockApi } from '@/services/mockService';
import { useCartStore } from '@/stores/cart';
import ProductCard from '@/components/product/ProductCard.vue';

const cartStore = useCartStore();

const categories = ref([]);
const products = ref([]);

const countdown = ref({
  hours: '06',
  minutes: '38',
  seconds: '24'
});

let timer = null;

const startCountdown = () => {
  let totalSeconds = (6 * 3600) + (38 * 60) + 24;
  timer = setInterval(() => {
    if (totalSeconds > 0) {
      totalSeconds--;
      const h = Math.floor(totalSeconds / 3600);
      const m = Math.floor((totalSeconds % 3600) / 60);
      const s = totalSeconds % 60;
      countdown.value = {
        hours: String(h).padStart(2, '0'),
        minutes: String(m).padStart(2, '0'),
        seconds: String(s).padStart(2, '0')
      };
    } else {
      clearInterval(timer);
    }
  }, 1000);
};

onMounted(async () => {
  startCountdown();
  try {
    const [catRes, prodRes] = await Promise.all([
      mockApi.getCategories(),
      mockApi.getProducts()
    ]);
    categories.value = catRes.data;
    products.value = prodRes.data;
  } catch (err) {
    console.error('فشل جلب البيانات:', err);
  }
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});

const discountedProducts = computed(() => {
  return products.value.filter(p => p.oldPrice !== null);
});

const featuredProducts = computed(() => {
  return products.value.filter(p => p.is_featured);
});
</script>