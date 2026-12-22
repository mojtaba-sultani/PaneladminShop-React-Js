import React from 'react';
import { Link, Navigate } from 'react-router';
import ChevronLeftRounded from '@mui/icons-material/ChevronLeftRounded';
import { settingsTabs } from '../settingsTabs';
import useIsCompactLayout from '../useIsCompactLayout';

export default function SettingsIndex() {
  const isCompact = useIsCompactLayout();

  // در دسکتاپ مثل قبل به اولین بخش تنظیمات هدایت می‌شویم
  if (!isCompact) return <Navigate to='/settings/store-info' replace />;

  return (
    <nav aria-label='بخش‌های تنظیمات' className='flex flex-col gap-2.5'>
      {settingsTabs.map((tab) => {
        const Icon = tab.icon;
        return (
          <Link
            key={tab.id}
            to={tab.path}
            className='group flex items-center gap-3 bg-bgBox border border-colorBorder rounded-md p-3 hover:border-primary active:scale-[0.99] transition duration-150'
          >
            {/* آیکون در سمت راست عنوان هر بخش */}
            <span className='shrink-0 w-11 h-11 rounded-md flex items-center justify-center bg-bgBody text-primary border border-colorBorder'>
              <Icon fontSize='small' titleAccess={tab.title} />
            </span>
            <span className='min-w-0 flex-1'>
              <span className='block text-sm font-bold text-colorText'>{tab.title}</span>
              <span className='block text-[11px] leading-5 mt-1 text-gray-500 dark:text-gray-400'>
                {tab.subitems.join(' • ')}
              </span>
            </span>
            <ChevronLeftRounded className='shrink-0 text-gray-400 group-hover:text-primary transition duration-150' />
          </Link>
        );
      })}
    </nav>
  );
}
