export const defaultProfile = {
  id: "profile",
  fullName: "لئوناردو دیکاپریو",
  email: "leonardo@example.com",
  phone: "09121234567",
  username: "leonardo",
  role: "مدیر کل",
  accountStatus: "فعال",
  avatar: "/images/Profile.jpg",
};

export const profileRoleOptions = [
  { value: "مدیر کل", label: "مدیر کل" },
  { value: "مدیر فروشگاه", label: "مدیر فروشگاه" },
  { value: "پشتیبان", label: "پشتیبان" },
  { value: "مشتری", label: "مشتری" },
];

export const profileStatusOptions = [
  { value: "فعال", label: "فعال" },
  { value: "در انتظار تایید", label: "در انتظار تایید" },
  { value: "مسدود", label: "مسدود" },
];

export const profileStatusStyles = {
  "فعال": {
    badge:
      "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-400",
    dot: "bg-green-500",
  },
  "در انتظار تایید": {
    badge:
      "bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  "مسدود": {
    badge:
      "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-400",
    dot: "bg-red-500",
  },
};
