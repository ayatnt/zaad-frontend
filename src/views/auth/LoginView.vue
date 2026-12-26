<template>
  <div class="min-h-[80vh] flex items-center justify-center px-4 py-12">
    <div class="max-w-md w-full bg-white rounded-3xl p-8 border border-border shadow-card text-start space-y-6">
      <!-- الشعار والترحيب -->
      <div class="text-center space-y-2">
        <router-link to="/" class="inline-flex items-center gap-2 text-3xl font-black text-primary">
          <span class="p-1.5 bg-success rounded-xl text-white text-2xl">🥗</span>
          <span>زاد</span>
        </router-link>
        <h1 class="text-xl font-bold text-dark pt-2">تسجيل الدخول إلى حسابك</h1>
        <p class="text-xs text-gray-500">أهلاً بك مجدداً! أدخل بياناتك للمتابعة والتسوق</p>
      </div>

      <!-- نموذج الدخول -->
      <form class="space-y-4" @submit.prevent="handleLogin">
        <AppInput
          v-model="form.loginId"
          label="البريد الإلكتروني أو رقم الجوال"
          placeholder="example@mail.com أو 05xxxxxxxx"
          required
        >
          <template #prefix>
            <span>✉️</span>
          </template>
        </AppInput>

        <div>
          <AppInput
            v-model="form.password"
            type="password"
            label="كلمة المرور"
            placeholder="••••••••"
            required
          >
            <template #prefix>
              <span>🔒</span>
            </template>
          </AppInput>
          <div class="flex justify-end mt-1.5">
            <a href="#" class="text-xs text-primary-light hover:underline font-medium">نسيت كلمة المرور؟</a>
          </div>
        </div>

        <div class="flex items-center">
          <label class="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
            <input v-model="form.remember" type="checkbox" class="w-4 h-4 text-primary rounded border-gray-300" />
            <span>تذكرني على هذا الجهاز</span>
          </label>
        </div>

        <AppButton
          type="submit"
          variant="primary"
          size="lg"
          class="w-full shadow-md"
          :loading="isLoading"
        >
          تسجيل الدخول
        </AppButton>
      </form>

      <!-- رابط التسجيل الجديد -->
      <div class="text-center pt-4 border-t border-gray-100 text-xs text-gray-600">
        ليس لديك حساب في زاد بعد؟
        <router-link to="/register" class="text-primary font-bold hover:underline ms-1">
          إنشاء حساب جديد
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
  loginId: 'ahmed@example.com',
  password: 'password123',
  remember: true
});

const isLoading = ref(false);

const handleLogin = async () => {
  isLoading.value = true;
  try {
    // تسجيل الدخول الحقيقي عبر الـ Store
    await authStore.login(form.value);

    // إذا كان الحساب مديراً، يتم توجيهه للداشبورد فوراً
    if (form.value.loginId.includes('admin') || (authStore.user && authStore.user.role === 'admin')) {
      router.push('/admin');
    } else {
      router.push('/');
    }
  } catch (err) {
    alert(err.response?.data?.message || 'بيانات الدخول غير صحيحة');
  } finally {
    isLoading.value = false;
  }

};
</script>