export const defaultStoreSettings = {
  id: "store",
  storeName: "فروشگاه من",
  logo: "",
  description: "فروشگاه اینترنتی ما با هدف ارائه محصولات باکیفیت و خدمات مطمئن به مشتریان فعالیت می‌کند.",
  phone: "021-12345678",
  mobile: "09123456789",
  email: "info@example.com",
  website: "https://example.com",
  address: "تهران، خیابان ولیعصر، کوچه ...، پلاک ...",
  workingHours: "شنبه تا پنجشنبه، ۹ تا ۱۸",
};

export const defaultShippingSettings = {
  id: "shipping",
  shippingCost: "50000",
  freeShippingThreshold: "500000",
  shippingMethods: [
    {
      id: "post",
      title: "پست پیشتاز",
      description: "ارسال ۲ تا ۴ روز کاری",
      cost: "50000",
      enabled: true,
    },
    {
      id: "courier",
      title: "پیک موتوری",
      description: "ارسال همان روز برای تهران",
      cost: "80000",
      enabled: true,
    },
    {
      id: "pickup",
      title: "تحویل حضوری",
      description: "دریافت حضوری از فروشگاه",
      cost: "0",
      enabled: false,
    },
  ],
};

export const defaultPaymentSettings = {
  id: "payment",
  gateways: [
    {
      id: "zarinpal",
      name: "زرین‌پال",
      merchantId: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
      enabled: true,
    },
    {
      id: "idpay",
      name: "آیدی‌پی",
      merchantId: "",
      enabled: false,
    },
  ],
  cashOnDelivery: {
    enabled: true,
    fee: "0",
    description: "پرداخت نقدی هنگام تحویل کالا در محل مشتری",
  },
  transactionStatuses: [
    { id: "paid", label: "پرداخت موفق", color: "green", enabled: true },
    { id: "pending", label: "در انتظار پرداخت", color: "orange", enabled: true },
    { id: "failed", label: "پرداخت ناموفق", color: "red", enabled: true },
    { id: "refunded", label: "مسترد شده", color: "blue", enabled: true },
  ],
};

export const defaultNotificationSettings = {
  id: "notifications",
  newOrder: { enabled: true, email: true, sms: false, push: true },
  orderStatusChange: { enabled: true, email: true, sms: true, push: false },
  messages: { enabled: true, email: false, sms: true, push: true },
};

export const permissionOptions = [
  { id: "manage_products", label: "مدیریت محصولات" },
  { id: "manage_orders", label: "مدیریت سفارش‌ها" },
  { id: "manage_discounts", label: "مدیریت تخفیف‌ها" },
  { id: "manage_users", label: "مدیریت کاربران" },
  { id: "view_reports", label: "مشاهده گزارش‌ها" },
  { id: "view_messages", label: "مشاهده پیام‌ها" },
  { id: "view_products", label: "مشاهده محصولات" },
  { id: "create_order", label: "ثبت سفارش" },
  { id: "view_orders", label: "مشاهده سفارش‌ها" },
];

export const getPermissionLabel = (permissionId) =>
  permissionOptions.find((option) => option.id === permissionId)?.label || permissionId;

export const defaultUserSettings = {
  id: "users",
  registrations: [
    {
      id: "u1",
      name: "علی احمدی",
      email: "ali@email.com",
      registeredAt: "۱۴۰۵/۰۳/۱۲",
      status: "تایید شده",
      role: "customer",
      permissions: ["view_products", "create_order"],
    },
    {
      id: "u2",
      name: "مریم رضایی",
      email: "maryam@email.com",
      registeredAt: "۱۴۰۵/۰۲/۲۸",
      status: "تایید شده",
      role: "support",
      permissions: ["view_orders", "view_messages", "view_products"],
    },
    {
      id: "u3",
      name: "رضا کریمی",
      email: "reza@email.com",
      registeredAt: "۱۴۰۵/۰۳/۲۰",
      status: "در انتظار تایید",
      role: "manager",
      permissions: [
        "manage_products",
        "manage_orders",
        "manage_discounts",
        "view_reports",
        "view_products",
        "view_orders",
      ],
    },
  ],
  roles: [
    {
      id: "admin",
      name: "مدیر کل",
      description: "دسترسی کامل به تمام بخش‌های پنل مدیریت",
      permissions: [
        "manage_products",
        "manage_orders",
        "manage_discounts",
        "manage_users",
        "view_reports",
        "view_messages",
        "view_products",
        "create_order",
        "view_orders",
      ],
    },
    {
      id: "manager",
      name: "مدیر فروشگاه",
      description: "مدیریت محصولات، سفارش‌ها و کدهای تخفیف",
      permissions: [
        "manage_products",
        "manage_orders",
        "manage_discounts",
        "view_reports",
        "view_products",
        "view_orders",
      ],
    },
    {
      id: "support",
      name: "پشتیبان",
      description: "مشاهده سفارش‌ها و پاسخ به پیام‌های مشتریان",
      permissions: ["view_orders", "view_messages", "view_products"],
    },
    {
      id: "customer",
      name: "مشتری",
      description: "دسترسی عادی به فروشگاه و ثبت سفارش",
      permissions: ["view_products", "create_order"],
    },
  ],
};

export const accentColorOptions = [
  { value: "#3b82f6", label: "آبی" },
  { value: "#10b981", label: "سبز" },
  { value: "#8b5cf6", label: "بنفش" },
  { value: "#f97316", label: "نارنجی" },
  { value: "#ef4444", label: "قرمز" },
  { value: "#ec4899", label: "صورتی" },
];

export const defaultAppearanceSettings = {
  id: "appearance",
  theme: "light",
  primaryColor: "#3b82f6",
  logo: "",
};

export const defaultSecuritySettings = {
  id: "security",
  lastPasswordChange: "",
};

export const settingsDefaults = {
  store: defaultStoreSettings,
  shipping: defaultShippingSettings,
  payment: defaultPaymentSettings,
  notifications: defaultNotificationSettings,
  users: defaultUserSettings,
  appearance: defaultAppearanceSettings,
  security: defaultSecuritySettings,
};
