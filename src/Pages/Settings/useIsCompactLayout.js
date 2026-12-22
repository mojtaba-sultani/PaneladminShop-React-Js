import { useEffect, useState } from 'react';

// موبایل و تبلت (زیر بریک‌پوینت lg در Tailwind یعنی کمتر از 1024 پیکسل)
// در این حالت هر بخش تنظیمات صفحه مستقل خودش را دارد و در صفحه ریشه فقط لیست تب‌ها نمایش داده می‌شود
const COMPACT_QUERY = '(max-width: 1023px)';

export default function useIsCompactLayout() {
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(COMPACT_QUERY).matches : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(COMPACT_QUERY);
    const handleChange = (event) => setIsCompact(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return isCompact;
}
