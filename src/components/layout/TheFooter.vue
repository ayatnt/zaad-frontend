<template>
  <footer class="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-start">
      <!-- نبذة عن زاد -->
      <div class="space-y-4">
        <div class="flex items-center gap-2 text-2xl font-black text-white">
          <span class="p-1 bg-success rounded-lg">🥗</span>
          <span>زاد</span>
        </div>
        <p class="text-sm text-slate-400 leading-relaxed">
          منصتكم المفضلة لتسوق البقالة والمنتجات الطازجة بجودة استثنائية وأسرع توصيل لباب منزلك.
        </p>
      </div>

      <!-- روابط سريعة -->
      <div>
        <h3 class="text-white font-bold text-base mb-3">التصنيفات الشائعة</h3>
        <ul class="space-y-2 text-sm text-slate-400">
          <li><router-link to="/category/produce" class="hover:text-white transition">فواكه وخضروات طازجة</router-link></li>
          <li><router-link to="/category/dairy" class="hover:text-white transition">الألبان والأجبان</router-link></li>
          <li><router-link to="/category/meat" class="hover:text-white transition">اللحوم والدواجن</router-link></li>
          <li><router-link to="/category/bakery" class="hover:text-white transition">المخبوزات اليومية</router-link></li>
        </ul>
      </div>

      <!-- خدمة العملاء والسياسات -->
      <div>
        <h3 class="text-white font-bold text-base mb-3">خدمة العملاء</h3>
        <ul class="space-y-2 text-sm text-slate-400">
          <li><a href="#" class="hover:text-white transition">سياسة الاسترجاع والاستبدال</a></li>
          <li><a href="#" class="hover:text-white transition">الشروط والأحكام</a></li>
          <li><a href="#" class="hover:text-white transition">سياسة الخصوصية وأمان البيانات</a></li>
          <li><a href="#" class="hover:text-white transition">الأسئلة الشائعة</a></li>
        </ul>
      </div>

      <!-- وسائل الدفع والأمان -->
      <div class="space-y-3">
        <h3 class="text-white font-bold text-base mb-2">تسوق آمن وموثوق</h3>
        <p class="text-xs text-slate-400">
          مدفوعات مؤمنة بالكامل ومتوافقة مع معيار أمان بطاقات الدفع PCI DSS العالمية.
        </p>
        <div class="flex flex-wrap gap-2 text-2xl pt-2">
          <span title="Mada">💳</span>
          <span title="Visa">💳</span>
          <span title="Mastercard">💳</span>
          <span title="Apple Pay">🍏</span>
          <span title="الدفع عند الاستلام">💵</span>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
      جميع الحقوق محفوظة © 2026 لمنصة زاد (Zaad) للتسوق الإلكتروني.
    </div>
  </footer>
</template>