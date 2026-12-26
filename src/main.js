import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import './assets/css/main.css';

// استيراد التنسيقات العامة و Tailwind CSS وخطوط Cairo
import './assets/css/main.css';

// إنشاء تطبيق Vue
const app = createApp(App);

// تفعيل Pinia لإدارة الحالة (State Management)
const pinia = createPinia();
app.use(pinia);

// تفعيل Vue Router للتنقل بين الصفحات
app.use(router);

// تثبيت التطبيق في وسم #app الموجود داخل index.html
app.mount('#app');
