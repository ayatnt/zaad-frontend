<template>
  <Teleport to="body">
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        @click.self="onBackdropClick"
      >
        <div
          :class="[
            'bg-white rounded-3xl border border-border shadow-2xl w-full p-6 text-start transform transition-all',
            maxWidthClass
          ]"
        >
          <!-- ترويسة النافذة -->
          <div class="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
            <h3 class="font-bold text-dark text-lg">{{ title }}</h3>
            <button
              type="button"
              class="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-dark transition"
              @click="$emit('close')"
            >
              ✕
            </button>
          </div>

          <!-- جسم النافذة -->
          <div class="mb-6">
            <slot />
          </div>

          <!-- تذييل النافذة -->
          <div v-if="$slots.footer" class="flex justify-end gap-2 pt-3 border-t border-gray-100">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  isOpen: Boolean,
  title: String,
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg', 'xl'].includes(v)
  },
  closeOnBackdrop: {
    type: Boolean,
    default: true
  }
});

const emit = defineEmits(['close']);

const maxWidthClass = computed(() => {
  const map = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-2xl'
  };
  return map[props.size] || 'max-w-md';
});

const onBackdropClick = () => {
  if (props.closeOnBackdrop) emit('close');
};

const handleKeyDown = (e) => {
  if (e.key === 'Escape' && props.isOpen) emit('close');
};

onMounted(() => window.addEventListener('keydown', handleKeyDown));
onUnmounted(() => window.removeEventListener('keydown', handleKeyDown));
</script>