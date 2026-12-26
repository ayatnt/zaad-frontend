<template>
  <div class="min-h-[85vh] flex items-center justify-center px-4 py-12">
    <div class="max-w-md w-full bg-white rounded-3xl p-8 border border-border shadow-card text-start space-y-6">
      <div class="text-center space-y-2">
        <router-link to="/" class="inline-flex items-center gap-2 text-3xl font-black text-primary">
          <span class="p-1.5 bg-success rounded-xl text-white text-2xl">🥗</span>
          <span>زاد</span>
        </router-link>
        <h1 class="text-xl font-bold text-dark pt-2">إنشاء حساب جديد</h1>
        <p class="text-xs text-gray-500">انضم لعائلة زاد واستمتع بتوصيل فائق السرعة وأفضل العروض</p>
      </div>

      <form class="space-y-4" @submit.prevent="handleRegister">
        <AppInput
          v-model="form.name"
          label="الاسم الكامل"
          placeholder="أدخل اسمك الكريم"
          required
        />

        <AppInput
          v-model="form.email"
          type="email"
          label="البريد الإلكتروني"
          placeholder="name@example.com"
          required
        />

        <AppInput
          v-model="form.phone"
          label="رقم الجوال"
          placeholder="05xxxxxxxx"
          required
        />

        <AppInput
          v-model="form.password"
          type="password"
          label="كلمة المرور"
          placeholder="لا تقل عن 8 خانات"
          required
        />

        <div class="flex items-start gap-2 pt-1">
          <input
            id="terms"
            v-model="form.terms"
            type="checkbox"
            required
            class="w-4 h-4 mt-0.5 text-primary rounded border-gray-300"
          />
          <label for="terms" class="text-xs text-gray-500 leading-relaxed cursor-pointer">
            أوافق على <a href="#" class="text-primary underline">شروط الاستخدام</a> و
            <a href="#" class="text-primary underline">سياسة الخصوصية</a> في زاد.
          </label>
        </div>

        <AppButton
          type="submit"
          variant="success"
          size="lg"
          class="w-full shadow-md"
          :loading="isLoading"
        >
          إنشاء الحساب
        </AppButton>
      </form>

      <div class="text-center pt-4 border-t border-gray-100 text-xs text-gray-600">
        لديك حساب بالفعل؟
        <router-link to="/login" class="text-primary font-bold hover:underline ms-1">
          تسجيل الدخول
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import AppInput from '@/components/common/AppInput.vue';
import AppButton from '@/components/common/AppButton.vue';

const router = useRouter();
const authStore = useAuthStore();

const form = ref({
  name: '',
  email: '',
  phone: '',
  password: '',
  terms: true
});

const isLoading = ref(false);

const handleRegister = async () => {
  isLoading.value = true;
  setTimeout(() => {
    authStore.login({ email: form.value.email });
    isLoading.value = false;
    router.push('/');
  }, 700);
};
</script>