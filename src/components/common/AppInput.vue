<template>
  <div class="w-full">
    <label v-if="label" :for="id" class="block text-sm font-semibold text-dark mb-1.5 text-start">
      {{ label }}
      <span v-if="required" class="text-danger">*</span>
    </label>
    <div class="relative">
      <div v-if="$slots.prefix" class="absolute inset-y-0 start-0 ps-3.5 flex items-center pointer-events-none text-gray-400">
        <slot name="prefix" />
      </div>
      
      <input
        :id="id"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :class="[
          'w-full bg-white border rounded-xl text-dark text-sm transition duration-150 focus:outline-none focus:ring-2',
          $slots.prefix ? 'ps-10' : 'ps-4',
          $slots.suffix ? 'pe-10' : 'pe-4',
          error 
            ? 'border-danger focus:border-danger focus:ring-red-100' 
            : 'border-border focus:border-primary-light focus:ring-blue-50',
          disabled ? 'bg-gray-50 cursor-not-allowed opacity-75' : ''
        ]"
        @input="$emit('update:modelValue', $event.target.value)"
      />

      <div v-if="$slots.suffix" class="absolute inset-y-0 end-0 pe-3.5 flex items-center text-gray-400">
        <slot name="suffix" />
      </div>
    </div>
    <p v-if="error" class="mt-1.5 text-xs text-danger text-start font-medium">{{ error }}</p>
    <p v-else-if="hint" class="mt-1 text-xs text-gray-500 text-start">{{ hint }}</p>
  </div>
</template>

<script setup>
defineProps({
  modelValue: [String, Number],
  id: {
    type: String,
    default: () => 'input-' + Math.random().toString(36).substr(2, 9)
  },
  label: String,
  placeholder: String,
  type: {
    type: String,
    default: 'text'
  },
  error: String,
  hint: String,
  required: Boolean,
  disabled: Boolean,
  readonly: Boolean
});

defineEmits(['update:modelValue']);
</script>