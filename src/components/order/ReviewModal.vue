<template>
  <AppModal
    :is-open="isOpen"
    title="تقييم الطلب والمنتجات"
    size="md"
    @close="$emit('close')"
  >
    <div class="space-y-4">
      <p class="text-xs text-gray-500">
        رأيك يهمنا لمساعدتنا في تقديم أفضل خدمة وتجربة تسوق. كيف كانت جودة المنتجات والتوصيل؟
      </p>

      <!-- محدد النجوم التفاعلي -->
      <div class="flex items-center justify-center gap-2 py-2">
        <button
          v-for="star in 5"
          :key="star"
          type="button"
          class="text-3xl transition duration-150 transform hover:scale-125 focus:outline-none"
          :class="star <= (hoverRating || rating) ? 'text-amber-400' : 'text-gray-300'"
          @mouseenter="hoverRating = star"
          @mouseleave="hoverRating = 0"
          @click="rating = star"
        >
          ★
        </button>
      </div>
      <div class="text-center text-xs font-bold text-dark">
        {{ ratingLabels[rating] || 'حدد التقييم بالضغط على النجوم' }}
      </div>

      <!-- حقل التعليق والملاحظات -->
      <div>
        <label class="block text-xs font-bold text-dark mb-1">ملاحظاتك ومقترحاتك:</label>
        <textarea
          v-model="comment"
          rows="3"
          placeholder="أخبرنا عن طزاجة المنتجات وسرعة التوصيل..."
          class="w-full bg-surface border border-border rounded-xl p-3 text-xs text-dark focus:outline-none focus:ring-2 focus:ring-primary-light"
        ></textarea>
      </div>
    </div>

    <template #footer>
      <AppButton variant="outline" size="sm" @click="$emit('close')">إلغاء</AppButton>
      <AppButton variant="success" size="sm" :disabled="rating === 0" @click="submitReview">
        إرسال التقييم
      </AppButton>
    </template>
  </AppModal>
</template>

<script setup>
import { ref } from 'vue';
import AppModal from '@/components/common/AppModal.vue';
import AppButton from '@/components/common/AppButton.vue';

defineProps({
  isOpen: Boolean,
  orderId: String
});

const emit = defineEmits(['close', 'submitted']);

const rating = ref(5);
const hoverRating = ref(0);
const comment = ref('');

const ratingLabels = {
  1: 'سيء جداً 😞',
  2: 'أقل من المتوقع 😐',
  3: 'جيد ومقبول 🙂',
  4: 'ممتاز جداً 😃',
  5: 'تجربة استثنائية وطازجة 🌟'
};

const submitReview = () => {
  emit('submitted', { rating: rating.value, comment: comment.value });
  alert('شكراً لتقييمك! تم تسجيل رأيك بنجاح.');
  emit('close');
};
</script>