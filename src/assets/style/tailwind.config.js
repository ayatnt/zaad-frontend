/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1E3A8A', // أزرق ملكي داكن للترويسة والعناوين
          light: '#2563EB',   // أزرق تفاعلي للروابط والأزرار الثانوية
        },
        success: '#16A34A',   // أخضر للإجراءات الرئيسية (أضف للسلة، إتمام الطلب)
        accent: '#F97316',    // برتقالي دافئ للعروض والتخفيضات
        surface: '#F8FAFC',   // رمادي فاتح لخلفيات الصفحات
        border: '#E2E8F0',    // الحدود والفواصل
        dark: '#0F172A',      // النص الأساسي
        danger: '#DC2626',    // أخطاء وحذف
      },
      fontFamily: {
        sans: ['Cairo', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        'card': '0 2px 10px -2px rgba(15, 23, 42, 0.05), 0 2px 6px -1px rgba(15, 23, 42, 0.03)',
        'float': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  plugins: [],
}