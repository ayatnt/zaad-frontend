import { dummyCategories, dummyProducts, dummyCoupons, dummyUser } from '@/data/dummyData';

const delay = (ms = 400) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  // جلب الفئات
  async getCategories() {
    await delay();
    return { data: dummyCategories };
  },

  // جلب المنتجات مع الفلترة والبحث
  async getProducts({ categoryId, search, sort } = {}) {
    await delay();
    let result = [...dummyProducts];

    if (categoryId) {
      result = result.filter(p => p.category_id === Number(categoryId));
    }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }

    if (sort === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    }

    return { data: result };
  },

  // جلب منتج محدد
  async getProductById(id) {
    await delay();
    const product = dummyProducts.find(p => p.id === Number(id));
    if (!product) throw new Error('المنتج غير موجود');
    return { data: product };
  },

  // التحقق من كود الخصم
  async validateCoupon(code, subtotal) {
    await delay(300);
    const coupon = dummyCoupons.find(c => c.code.toUpperCase() === code.toUpperCase());
    if (!coupon) {
      throw new Error('كود الخصم غير صالح');
    }
    if (subtotal < coupon.min_total) {
      throw new Error(`الحد الأدنى لتطبيق الكود هو ${coupon.min_total} ر.س`);
    }
    return { data: coupon };
  },

  // إنشاء طلب جديد
  async createOrder(orderPayload) {
    await delay(800);
    const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    return {
      data: {
        id: orderId,
        ...orderPayload,
        status: 'received',
        created_at: new Date().toISOString()
      }
    };
  }
};