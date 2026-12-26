import { createRouter, createWebHistory } from 'vue-router';
import StoreLayout from '@/layouts/StoreLayout.vue';
import HomeView from '@/views/HomeView.vue';

// استيراد صفحة لوحة الإدارة المستقلة
import AdminDashboardView from '@/views/AdminDashboardView.vue';

const routes = [
  // ==========================================================
  // 1. مسار لوحة الإدارة المستقل تماماً (شاشة كاملة منفصلة)
  // ==========================================================
  {
    path: '/admin',
    name: 'admin-dashboard',
    component: AdminDashboardView,
    meta: { title: 'زاد | لوحة تحكم الإدارة' }
  },

  // ==========================================================
  // 2. مسارات المتجر العادي (تفتح داخل StoreLayout مع النافبار والفوتر)
  // ==========================================================
  {
    path: '/',
    component: StoreLayout,
    children: [
      {
        path: '',
        name: 'home',
        component: HomeView,
        meta: { title: 'زاد | مقاضيك اليومية طازجة' }
      },
      {
        path: 'cart',
        name: 'cart',
        component: () => import('@/views/CartView.vue'),
        meta: { title: 'زاد | سلة التسوق' }
      },
      {
        path: 'wishlist',
        name: 'wishlist',
        component: () => import('@/views/WishlistView.vue'),
        meta: { title: 'زاد | قائمة المفضلة' }
      },
      {
        path: 'category/:slug?',
        name: 'category',
        component: () => import('@/views/CategoryView.vue'),
        meta: { title: 'زاد | تصفح المنتجات' }
      },
      {
        path: 'product/:id',
        name: 'product-detail',
        component: () => import('@/views/ProductDetailView.vue'),
        meta: { title: 'زاد | تفاصيل المنتج' }
      },
      {
        path: 'checkout',
        name: 'checkout',
        component: () => import('@/views/CheckoutView.vue'),
        meta: { title: 'زاد | إتمام الطلب والدفع' }
      },
      {
        path: 'order-success/:id',
        name: 'order-success',
        component: () => import('@/views/OrderSuccessView.vue'),
        meta: { title: 'زاد | تأكيد الطلب' }
      },
      {
        path: 'account',
        name: 'account',
        component: () => import('@/views/AccountView.vue'),
        meta: { title: 'زاد | حسابي والطلبات' }
      },

      // مسارات المصادقة (موجودة داخل مجلد views/auth)
      {
        path: 'login',
        name: 'login',
        component: () => import('@/views/auth/LoginView.vue'),
        meta: { title: 'زاد | تسجيل الدخول' }
      },
      {
        path: 'register',
        name: 'register',
        component: () => import('@/views/auth/RegisterView.vue'),
        meta: { title: 'زاد | إنشاء حساب جديد' }
      },
      {
        path: 'forgot-password',
        name: 'forgot-password',
        component: () => import('@/views/auth/ForgotPasswordView.vue'),
        meta: { title: 'زاد | استعادة كلمة المرور' }
      }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  }
});

// تحديث عنوان الصفحة في المتصفح تلقائياً
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'زاد | بقالة وتسوق إلكتروني';
  next();
});

export default router;