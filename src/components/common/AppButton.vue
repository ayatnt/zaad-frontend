
<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center font-medium rounded-xl transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 select-none',
      variantClasses[variant],
      sizeClasses[size],
      (disabled || loading) ? 'opacity-60 cursor-not-allowed' : 'active:scale-[0.98]'
    ]"
    @click="$emit('click', $event)"
  >
    <svg
      v-if="loading"
      class="animate-spin -ms-1 me-2 h-5 w-5 text-current"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
    </svg>
    <slot name="icon-start"></slot>
    <span><slot /></span>
    <slot name="icon-end"></slot>
  </button>
</template>

<script setup>

defineProps({
  variant: {
    type: String,
    default: 'success', // الإجراء الأساسي في زاد هو الأخضر (#16A34A)
    validator: (v) => ['primary', 'primary-light', 'success', 'accent', 'danger', 'outline', 'ghost'].includes(v)
  },
  size: {
    type: String,
    default: 'md',
    validator: (s) => ['sm', 'md', 'lg'].includes(s)
  },
  type: {
    type: String,
    default: 'button'
  },
  loading: Boolean,
  disabled: Boolean,
});

defineEmits(['click']);

const variantClasses = {
  primary: 'bg-primary text-white hover:bg-blue-900 focus:ring-primary',
  'primary-light': 'bg-primary-light text-white hover:bg-blue-700 focus:ring-primary-light',
  success: 'bg-success text-white hover:bg-green-700 focus:ring-success shadow-sm',
  accent: 'bg-accent text-white hover:bg-orange-600 focus:ring-accent',
  danger: 'bg-danger text-white hover:bg-red-700 focus:ring-danger',
  outline: 'border border-border bg-transparent text-dark hover:bg-gray-100 focus:ring-gray-300',
  ghost: 'bg-transparent text-dark hover:bg-gray-100 focus:ring-transparent'
};

const sizeClasses = {
  sm: 'px-3 py-1.5 text-xs h-9 min-h-0',
  md: 'px-5 py-2.5 text-sm h-11',
  lg: 'px-6 py-3.5 text-base h-12 text-base font-semibold'
};
</script>