import React from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import { settingsTabs } from '../settingsTabs';
import useIsCompactLayout from '../useIsCompactLayout';

export default function SettingsLayout() {
  const isCompact = useIsCompactLayout();
  const location = useLocation();
  const isSettingsRoot = location.pathname.replace(/\/+$/, '') === '/settings';

  return (
    <div className='p-3 w-full text-colorText'>
      <div className='mb-4 md:mb-5'>
        {/* در موبایل و تبلت، در صفحات هر بخش دکمه بازگشت به صفحه ریشه تنظیمات نمایش داده می‌شود */}
        {isCompact && !isSettingsRoot && (
          <Link
            to='/settings'
            className='inline-flex items-center gap-2 mb-4 rounded-md border border-colorBorder bg-bgBox px-3 py-2 text-sm font-medium text-colorText hover:border-primary transition duration-150'
          >
            <ArrowForwardRounded fontSize='small' className='text-primary' />
            بازگشت به تنظیمات
          </Link>
        )}
        <h1 className='text-xl md:text-2xl font-bold text-colorText'>تنظیمات</h1>
        <p className='text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1 leading-6'>
          مدیریت اطلاعات فروشگاه، ارسال، پرداخت، اعلان‌ها، کاربران، ظاهر و امنیت در یک مکان
        </p>
      </div>

      {isCompact ? (
        // موبایل و تبلت: صفحه ریشه فقط لیست تب‌ها را نشان می‌دهد و هر تب صفحه جداگانه خودش را دارد
        <Outlet />
      ) : (
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-4 items-start'>
          <aside className='lg:col-span-4 xl:col-span-3 bg-bgBox border border-colorBorder rounded-md p-2 flex flex-col gap-2 lg:sticky lg:top-20'>
            {settingsTabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <NavLink
                  key={tab.id}
                  to={tab.path}
                  title={tab.title}
                  className={({ isActive }) =>
                    `flex items-start gap-3 rounded-md p-3 border transition duration-150 ${
                      isActive
                        ? 'bg-primary text-white border-primary shadow-sm'
                        : 'bg-bgBody border-colorBorder text-colorText hover:border-primary'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {/* آیکون در سمت راست هر تب (ابتدا در چیدمان راست‌به‌چپ) */}
                      <span
                        className={`shrink-0 w-10 h-10 rounded-md flex items-center justify-center ${
                          isActive ? 'bg-white/15 text-white' : 'bg-bgBox text-primary border border-colorBorder'
                        }`}
                      >
                        <Icon fontSize='small' titleAccess={tab.title} />
                      </span>
                      <span className='min-w-0'>
                        <span
                          className={`block text-sm font-bold ${
                            isActive ? 'text-white' : 'text-colorText'
                          }`}
                        >
                          {tab.title}
                        </span>
                        <span
                          className={`block text-[11px] leading-5 mt-1 ${
                            isActive ? 'text-white/80' : 'text-gray-500 dark:text-gray-400'
                          }`}
                        >
                          {tab.subitems.join(' • ')}
                        </span>
                      </span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </aside>

          <section className='lg:col-span-8 xl:col-span-9 min-w-0'>
            <Outlet />
          </section>
        </div>
      )}
    </div>
  );
}
