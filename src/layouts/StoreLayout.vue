<template>
  <div class="min-h-screen flex flex-col bg-surface text-dark" dir="rtl">
    <TheNavbar />
    <CartDrawer />
    
    <main class="flex-grow">
      <router-view />
    </main>

    <TheFooter />
  </div>
</template>

<script setup>
import TheNavbar from '@/components/layout/TheNavbar.vue';
import TheFooter from '@/components/layout/TheFooter.vue';
import CartDrawer from '@/components/layout/CartDrawer.vue';
</script>