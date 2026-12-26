<template>
  <article class="bg-white rounded-3xl border border-slate-200/60 hover:border-emerald-500/40 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(16,185,129,0.12)] transition-all duration-300 flex flex-col justify-between overflow-hidden group relative text-start">
    
    <!-- زر المفضلة التفاعلي المنبثق -->
    <button
      type="button"
      :class="[
        'absolute top-3 end-3 z-20 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200',
        isFavorited
          ? 'bg-red-50 text-red-500 scale-105 shadow-sm'
          : 'bg-white/80 backdrop-blur-sm text-slate-400 hover:text-red-500 hover:bg-white shadow-sm'
      ]"
      title="حفظ في المفضلة"
      @click="toggleFavorite"
    >
      <span class="text-sm transition-transform active:scale-75">
        {{ isFavorited ? '❤️' : '🤍' }}
      </span>
    </button>

    <!-- شارة الخصم أو التوفر -->
    <div class="absolute top-3 start-3 z-10 flex flex-col gap-1">
      <span
        v-if="product.oldPrice"
        class="bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-[10px] font-black px-2 py-0.5 rounded-lg shadow-sm font-mono tracking-tight"
      >
        وفر {{ discountPercentage }}%
      </span>
      <span
        v-if="product.stock_qty <= 5"
        class="bg-rose-50 text-rose-600 border border-rose-200 text-[9px] font-bold px-1.5 py-0.5 rounded-md"
      >
        بقي {{ product.stock_qty }} فقط
      </span>
    </div>

    <!-- صورة المنتج بنقاء فائق -->
    <div class="relative overflow-hidden bg-gradient-to-b from-slate-50/60 to-white aspect-square p-5 flex items-center justify-center">
      <img
        :src="product.image"
        :alt="product.name"
        loading="lazy"
        class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 ease-out"
      />
    </div>

    <!-- محتوى البطاقة الفاخر -->
    <div class="p-4 flex flex-col flex-grow">
      
      <div class="flex items-center justify-between text-[11px] text-slate-400 font-bold mb-1">
        <span>{{ product.unit }}</span>
        <span class="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded text-[10px]">طازج 🌿</span>
      </div>

      <router-link
        :to="`/product/${product.id}`"
        class="text-slate-900 font-bold text-sm hover:text-emerald-700 line-clamp-2 leading-snug mb-2 transition"
      >
        {{ product.name }}
      </router-link>

      <!-- السعر والعداد الذكي -->
      <div class="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <div>
          <div class="text-base font-black text-slate-900 font-mono">
            {{ Number(product.price).toFixed(2) }} <span class="text-[10px] font-sans font-normal text-slate-500">ر.س</span>
          </div>
          <div v-if="product.oldPrice" class="text-[11px] text-slate-400 line-through font-mono">
            {{ Number(product.oldPrice).toFixed(2) }} ر.س
          </div>
        </div>

        <!-- عداد نانا وطلبات التفاعلي [- 1 +] -->
        <div>
          <button
            v-if="quantityInCart === 0"
            type="button"
            class="bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1 shadow-md shadow-emerald-600/20 transition-all duration-200"
            @click="handleAddToCart"
          >
            <span class="text-sm font-black leading-none">+</span>
            <span>أضف</span>
          </button>

          <div
            v-else
            class="flex items-center bg-emerald-600 text-white rounded-xl overflow-hidden shadow-md shadow-emerald-600/25 p-0.5"
          >
            <button
              type="button"
              class="w-7 h-7 flex items-center justify-center text-sm font-black hover:bg-emerald-700 rounded-lg active:scale-90 transition"
              @click="cartStore.updateQuantity(product.id, quantityInCart - 1)"
            >
              -
            </button>
            <span class="w-6 text-center font-mono font-black text-xs">{{ quantityInCart }}</span>
            <button
              type="button"
              class="w-7 h-7 flex items-center justify-center text-sm font-black hover:bg-emerald-700 rounded-lg active:scale-90 transition disabled:opacity-50"
              :disabled="quantityInCart >= product.stock_qty"
              @click="cartStore.updateQuantity(product.id, quantityInCart + 1)"
            >
              +
            </button>
          </div>
        </div>

      </div>
    </div>

  </article>
</template>

<script setup>
import { computed } from 'vue';
import { useCartStore } from '@/stores/cart';
import { useWishlistStore } from '@/stores/wishlist';

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
});

const cartStore = useCartStore();
const wishlistStore = useWishlistStore();

const isFavorited = computed(() => wishlistStore.isInWishlist(props.product.id));

const quantityInCart = computed(() => {
  const item = cartStore.items.find(i => i.product.id === props.product.id);
  return item ? item.quantity : 0;
});

const discountPercentage = computed(() => {
  if (!props.product.oldPrice) return 0;
  return Math.round(((props.product.oldPrice - props.product.price) / props.product.oldPrice) * 100);
});

const toggleFavorite = () => {
  wishlistStore.toggleWishlist(props.product);
};

const handleAddToCart = () => {
  try {
    cartStore.addToCart(props.product, 1);
  } catch (err) {
    alert(err.message);
  }
};
</script>