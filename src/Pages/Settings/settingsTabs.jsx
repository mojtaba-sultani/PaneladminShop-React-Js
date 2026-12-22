import StorefrontRoundedIcon from '@mui/icons-material/StorefrontRounded';
import LocalShippingRoundedIcon from '@mui/icons-material/LocalShippingRounded';
import PaymentRoundedIcon from '@mui/icons-material/PaymentRounded';
import NotificationsActiveRoundedIcon from '@mui/icons-material/NotificationsActiveRounded';
import ManageAccountsRoundedIcon from '@mui/icons-material/ManageAccountsRounded';
import PaletteRoundedIcon from '@mui/icons-material/PaletteRounded';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';

export const settingsTabs = [
  {
    id: 'store-info',
    path: '/settings/store-info',
    title: 'اطلاعات فروشگاه',
    icon: StorefrontRoundedIcon,
    subitems: ['نام فروشگاه', 'لوگو', 'توضیحات', 'اطلاعات تماس', 'آدرس حضوری'],
  },
  {
    id: 'shipping',
    path: '/settings/shipping',
    title: 'تنظیمات ارسال',
    icon: LocalShippingRoundedIcon,
    subitems: ['هزینه ارسال', 'روش‌های ارسال'],
  },
  {
    id: 'payment',
    path: '/settings/payment',
    title: 'تنظیمات پرداخت',
    icon: PaymentRoundedIcon,
    subitems: ['درگاه پرداخت', 'پرداخت نقدی', 'وضعیت تراکنش‌ها'],
  },
  {
    id: 'notifications',
    path: '/settings/notifications',
    title: 'اعلان‌ها',
    icon: NotificationsActiveRoundedIcon,
    subitems: ['اعلان سفارش جدید', 'تغییر وضعیت سفارش', 'پیام‌ها'],
  },
  {
    id: 'users',
    path: '/settings/users',
    title: 'مدیریت کاربران',
    icon: ManageAccountsRoundedIcon,
    subitems: ['ثبت‌نامی‌ها', 'نقش‌ها', 'سطح دسترسی هر کاربر'],
  },
  {
    id: 'appearance',
    path: '/settings/appearance',
    title: 'ظاهر و شخصی‌سازی',
    icon: PaletteRoundedIcon,
    subitems: ['تم روشن و تاریک', 'رنگ اصلی', 'لوگو'],
  },
  {
    id: 'security',
    path: '/settings/security',
    title: 'امنیت و حریم خصوصی',
    icon: SecurityRoundedIcon,
    subitems: ['تغییر رمز عبور'],
  },
];
