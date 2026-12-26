export const dummyCategories = [
  { id: 1, name_ar: 'الخضروات والفواكه', name_en: 'Fruits & Vegetables', icon: '🍎', slug: 'produce', count: 24 },
  { id: 2, name_ar: 'الألبان والأجبان', name_en: 'Dairy & Eggs', icon: '🧀', slug: 'dairy', count: 18 },
  { id: 3, name_ar: 'اللحوم والدواجن', name_en: 'Meat & Poultry', icon: '🥩', slug: 'meat', count: 12 },
  { id: 4, name_ar: 'المخبوزات والحلويات', name_en: 'Bakery', icon: '🥖', slug: 'bakery', count: 15 },
  { id: 5, name_ar: 'المشروبات والعصائر', name_en: 'Beverages', icon: '🧃', slug: 'beverages', count: 20 },
  { id: 6, name_ar: 'المؤن والمعلبات', name_en: 'Pantry', icon: '🥫', slug: 'pantry', count: 32 }
];

export const dummyProducts = [
  {
    id: 101,
    sku: 'PRD-APP-01',
    name: 'تفاح أحمر سكري طازج',
    description: 'تفاح إيطالي منتقى بعناية، غني بالفيتامينات وطبيعي 100%.',
    price: 8.50,
    oldPrice: 10.00,
    unit: 'كجم',
    stock_qty: 45,
    category_id: 1,
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&auto=format&fit=crop&q=80',
    is_active: true,
    is_featured: true,
    rating: 4.8,
    reviews_count: 28
  },
  {
    id: 102,
    sku: 'PRD-MILK-02',
    name: 'حليب بقري طازج كامل الدسم',
    description: 'حليب مبستر طبيعي من مزارع محلية بدون أي مواد حافظة.',
    price: 6.00,
    oldPrice: null,
    unit: '1 لتر',
    stock_qty: 30,
    category_id: 2,
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&auto=format&fit=crop&q=80',
    is_active: true,
    is_featured: true,
    rating: 4.9,
    reviews_count: 54
  },
  {
    id: 103,
    sku: 'PRD-BREAD-03',
    name: 'خبز التوست بالحبوب الكاملة',
    description: 'مخبوز طازج يومياً من القمح الكامل، مثالي للإفطار الصحي.',
    price: 4.50,
    oldPrice: 5.50,
    unit: 'كيس (600 جم)',
    stock_qty: 18,
    category_id: 4,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop&q=80',
    is_active: true,
    is_featured: false,
    rating: 4.6,
    reviews_count: 19
  },
  {
    id: 104,
    sku: 'PRD-MEAT-04',
    name: 'صدور دجاج مبردة خالية من العظم',
    description: 'دجاج محلي طازج مبرد ومعبأ وفق أعلى معايير الجودة والسلامة الغذائية.',
    price: 22.00,
    oldPrice: 26.00,
    unit: 'طبق (900 جم)',
    stock_qty: 10,
    category_id: 3,
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500&auto=format&fit=crop&q=80',
    is_active: true,
    is_featured: true,
    rating: 4.9,
    reviews_count: 42
  },
  {
    id: 105,
    sku: 'PRD-BEV-05',
    name: 'عصير برتقال طبيعي معصور طازج',
    description: 'عصير برتقال صافي بدون سكر مضاف، مصدر ممتاز لفيتامين C.',
    price: 9.00,
    oldPrice: null,
    unit: '1.5 لتر',
    stock_qty: 25,
    category_id: 5,
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&auto=format&fit=crop&q=80',
    is_active: true,
    is_featured: false,
    rating: 4.7,
    reviews_count: 15
  },
  {
    id: 106,
    sku: 'PRD-VEG-06',
    name: 'طماطم بلدي طازجة',
    description: 'طماطم محلية حمراء غنية بالطعم والقوام المناسب للسلطات والطهي.',
    price: 4.00,
    oldPrice: 5.00,
    unit: 'كجم',
    stock_qty: 5, // كمية منخفضة لاختبار التنبيه
    category_id: 1,
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=80',
    is_active: true,
    is_featured: true,
    rating: 4.5,
    reviews_count: 31
  }
];

export const dummyCoupons = [
  { code: 'ZAAD10', type: 'percentage', value: 10, min_total: 50 },
  { code: 'FREE20', type: 'fixed', value: 20, min_total: 100 }
];

export const dummyUser = {
  id: 1,
  name: 'أحمد محمود',
  email: 'ahmed@example.com',
  phone: '0501234567',
  role: 'customer',
  addresses: [
    {
      id: 1,
      city: 'الرياض',
      district: 'حي الملقا',
      street: 'شارع أنس بن مالك',
      notes: 'عمارة 14 - الدور الثاني شقة 6',
      is_default: true
    },
    {
      id: 2,
      city: 'الرياض',
      district: 'حي العليا',
      street: 'شارع التخصصي',
      notes: 'مكتب العمل - الطابق 3',
      is_default: false
    }
  ]
};

export const deliverySlots = [
  { id: 'morning', label: 'صباحاً (9:00 ص - 12:00 م)' },
  { id: 'afternoon', label: 'ظهراً (1:00 م - 4:00 م)' },
  { id: 'evening', label: 'مساءً (5:00 م - 9:00 م)' }
];