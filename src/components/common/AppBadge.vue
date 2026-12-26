<template>
  <span
    :class="[
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold select-none',
      badgeStyles[variant]
    ]"
  >
    <slot />
  </span>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'success', 'accent', 'danger', 'gray'].includes(v)
  }
});

const badgeStyles = {
  primary: 'bg-blue-100 text-primary',
  success: 'bg-green-100 text-success',
  accent: 'bg-orange-100 text-accent',
  danger: 'bg-red-100 text-danger',
  gray: 'bg-slate-100 text-slate-600'
};
</script>