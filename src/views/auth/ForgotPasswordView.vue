<template>
  <div class="min-h-[80vh] flex items-center justify-center px-4 py-12 text-start" dir="rtl">
    <div class="max-w-md w-full bg-white rounded-3xl p-8 border border-border shadow-card space-y-6">
      
      <!-- شعار زاد والترويسة -->
      <div class="text-center space-y-2">
        <router-link to="/" class="inline-flex items-center gap-2 text-3xl font-black text-primary">
          <span class="p-1.5 bg-success rounded-xl text-white text-2xl">🥗</span>
          <span>زاد</span>
        </router-link>

        <div class="w-12 h-12 bg-blue-50 text-primary rounded-2xl flex items-center justify-center text-2xl mx-auto mt-4">
          🔑
        </div>

        <h1 class="text-xl font-bold text-dark pt-1">استعادة كلمة المرور</h1>
        <p class="text-xs text-gray-500 leading-relaxed">
          {{ step === 1 
              ? 'أدخل بريدك الإلكتروني أو رقم جوالك المسجل وسنرسل لك رمز تحقق لإعادة التعيين.' 
              : 'أدخل رمز التحقق المرسل وكلمة المرور الجديدة لحسابك.' 
          }}
        </p>
      </div>

      <!-- تنبيه نجاح العملية بالكامل -->
      <div
        v-if="resetSuccess"
        class="p-5 bg-green-50 border border-green-200 rounded-2xl text-center space-y-3"
      >
        <span class="text-3xl block">🎉</span>
        <h2 class="text-sm font-bold text-success">تم تغيير كلمة المرور بنجاح!</h2>
        <p class="text-xs text-gray-600">يمكنك الآن تسجيل الدخول إلى حسابك بكلمة المرور الجديدة.</p>
        <div class="pt-2">
          <router-link to="/login">
            <AppButton variant="success" size="md" class="w-full">
              الانتقال لتسجيل الدخول
            </AppButton>
          </router-link>
        </div>
      </div>

      <!-- الخطوة 1: إدخال البريد الإلكتروني أو الجوال -->
      <form v-else-if="step === 1" class="space-y-4" @submit.prevent="handleSendCode">
        <AppInput
          v-model="identifier"
          label="البريد الإلكتروني أو رقم الجوال"
          placeholder="example@mail.com أو 05xxxxxxxx"
          required
        >
          <template #prefix>
            <span>✉️</span>
          </template>
        </AppInput>

        <AppButton
          type="submit"
          variant="primary"
          size="lg"
          class="w-full shadow-md"
          :loading="isLoading"
        >
          إرسال رمز التحقق
        </AppButton>

        <div class="text-center pt-2">
          <router-link to="/login" class="text-xs text-gray-500 hover:text-dark">
            تذكرت كلمة المرور؟ <span class="text-primary font-bold">تسجيل الدخول</span>
          </router-link>
        </div>
      </form>

      <!-- الخطوة 2: إدخال رمز التحقق وكلمة المرور الجديدة (FR-1.3) -->
      <form v-else-if="step === 2" class="space-y-4" @submit.prevent="handleResetPassword">
        <!-- إشعار الرمز المرسل -->
        <div class="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-primary flex items-center justify-between">
          <span>تم إرسال الرمز إلى: <strong>{{ identifier }}</strong></span>
          <button type="button" class="text-xs text-danger font-semibold hover:underline" @click="step = 1">
            تغيير
          </button>
        </div>

        <AppInput
          v-model="otpCode"
          label="رمز التحقق (OTP)"
          placeholder="أدخل رمز التحقق (مثال: 1234)"
          maxlength="6"
          required
        >
          <template #prefix>
            <span>🔢</span>
          </template>
        </AppInput>

        <AppInput
          v-model="newPassword"
          type="password"
          label="كلمة المرور الجديدة"
          placeholder="لا تقل عن 8 خانات"
          required
        >
          <template #prefix>
            <span>🔒</span>
          </template>
        </AppInput>

        <AppInput
          v-model="confirmPassword"
          type="password"
          label="تأكيد كلمة المرور الجديدة"
          placeholder="أعد إدخال كلمة المرور"
          :error="passwordError"
          required
        >
          <template #prefix>
            <span>🔒</span>
          </template>
        </AppInput>

        <AppButton
          type="submit"
          variant="success"
          size="lg"
          class="w-full shadow-md"
          :loading="isLoading"
        >
          حفظ كلمة المرور وتأكيد الحساب
        </AppButton>

        <div class="text-center pt-2">
          <button
            type="button"
            class="text-xs text-gray-500 hover:text-primary transition"
            :disabled="resendTimer > 0"
            @click="handleSendCode"
          >
            <span v-if="resendTimer > 0">إعادة إرسال الرمز خلال {{ resendTimer }} ثانية</span>
            <span v-else class="font-bold text-primary">لم يصلك الرمز؟ إعادة الإرسال</span>
          </button>
        </div>
      </form>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import AppInput from '@/components/common/AppInput.vue';
import AppButton from '@/components/common/AppButton.vue';

const step = ref(1);
const identifier = ref('');
const otpCode = ref('');
const newPassword = ref('');
const confirmPassword = ref('');
const passwordError = ref('');

const isLoading = ref(false);
const resetSuccess = ref(false);
const resendTimer = ref(0);

let timerInterval = null;

const startCountdown = () => {
  resendTimer.value = 60;
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (resendTimer.value > 0) {
      resendTimer.value--;
    } else {
      clearInterval(timerInterval);
    }
  }, 1000);
};

const handleSendCode = () => {
  if (!identifier.value.trim()) return;
  isLoading.value = true;

  // محاكاة الاتصال بالخادم
  setTimeout(() => {
    isLoading.value = false;
    step.value = 2;
    startCountdown();
  }, 700);
};

const handleResetPassword = () => {
  passwordError.value = '';

  if (newPassword.value.length < 8) {
    passwordError.value = 'كلمة المرور يجب أن لا تقل عن 8 أحرف';
    return;
  }

  if (newPassword.value !== confirmPassword.value) {
    passwordError.value = 'كلمتا المرور غير متطابقتين';
    return;
  }

  isLoading.value = true;

  // محاكاة حفظ التحديث في الخادم
  setTimeout(() => {
    isLoading.value = false;
    resetSuccess.value = true;
  }, 800);
};
</script>