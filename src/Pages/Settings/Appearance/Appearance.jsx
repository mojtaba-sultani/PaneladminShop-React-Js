import React, { useContext, useEffect, useRef } from 'react';
import PaletteRounded from '@mui/icons-material/PaletteRounded';
import LightModeRounded from '@mui/icons-material/LightModeRounded';
import DarkModeRounded from '@mui/icons-material/DarkModeRounded';
import ColorLensRounded from '@mui/icons-material/ColorLensRounded';
import ImageRounded from '@mui/icons-material/ImageRounded';
import { ThemeContext } from '../../../Contexts/ThemeContext';
import useSettingsSection from '../useSettingsSection';
import { accentColorOptions, defaultAppearanceSettings } from '../settingsDefaults';
import LogoUploader from '../Components/LogoUploader';
import {
  SaveErrorAlert,
  SettingsCard,
  SettingsError,
  SettingsLoading,
  SettingsPageHeader,
  SettingsSaveBar,
  SettingsToast,
} from '../Components/SettingsUI';

const themeOptions = [
  {
    value: 'light',
    title: 'تم روشن',
    description: 'مناسب محیط‌های پرنور و استفاده در روز',
    icon: LightModeRounded,
  },
  {
    value: 'dark',
    title: 'تم تاریک',
    description: 'مناسب محیط‌های کم‌نور و کاهش خستگی چشم',
    icon: DarkModeRounded,
  },
];

export default function Appearance() {
  const { theme, setTheme, accentColor, setAccentColor } = useContext(ThemeContext);
  const { formData, setFormData, loading, saving, loadError, saveError, toast, dismissToast, save, reset } =
    useSettingsSection('appearance', defaultAppearanceSettings);
  const syncedRef = useRef(false);

  // هماهنگ‌کردن فرم با تم و رنگ اصلی فعلی برنامه پس از بارگذاری اولیه
  useEffect(() => {
    if (!loading && !loadError && !syncedRef.current) {
      syncedRef.current = true;
      setFormData((prev) => ({ ...prev, theme, primaryColor: accentColor }));
    }
  }, [loading, loadError, theme, accentColor, setFormData]);

  const handleThemeChange = (value) => {
    setTheme(value);
    setFormData((prev) => ({ ...prev, theme: value }));
  };

  const handleAccentChange = (value) => {
    setAccentColor(value);
    setFormData((prev) => ({ ...prev, primaryColor: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await save(
      { ...formData, theme, primaryColor: accentColor },
      'تنظیمات ظاهر و شخصی‌سازی با موفقیت ذخیره شد.'
    );
  };

  const handleReset = () => {
    const saved = reset();
    setTheme(saved.theme || 'light');
    setAccentColor(saved.primaryColor || '#3b82f6');
  };

  if (loading) return <SettingsLoading />;
  if (loadError) return <SettingsError message={loadError.message} />;

  return (
    <>
      <SettingsPageHeader
        icon={PaletteRounded}
        title='ظاهر و شخصی‌سازی'
        description='تم روشن یا تاریک، رنگ اصلی و لوگوی موردنظر خود را برای پنل انتخاب کنید.'
      />

      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        <SettingsCard
          title='تم روشن و تاریک'
          description='تم نمایش پنل مدیریت را انتخاب کنید؛ تغییر تم بلافاصله اعمال می‌شود.'
          icon={LightModeRounded}
        >
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
            {themeOptions.map((option) => {
              const Icon = option.icon;
              const isActive = theme === option.value;
              return (
                <button
                  key={option.value}
                  type='button'
                  onClick={() => handleThemeChange(option.value)}
                  aria-pressed={isActive}
                  className={`flex items-center gap-3 text-right rounded-md border-2 p-4 transition duration-150 ${
                    isActive
                      ? 'border-primary bg-bgBody'
                      : 'border-colorBorder bg-bgBody hover:border-primary'
                  }`}
                >
                  <span
                    className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                      isActive ? 'bg-primary text-white' : 'bg-bgBox text-colorText'
                    }`}
                  >
                    <Icon />
                  </span>
                  <span className='min-w-0'>
                    <span className='block text-sm font-bold text-colorText'>{option.title}</span>
                    <span className='block text-xs text-gray-500 dark:text-gray-400 mt-1 leading-5'>
                      {option.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </SettingsCard>

        <SettingsCard
          title='رنگ اصلی'
          description='رنگ اصلی دکمه‌ها، فیلدها و عناصر برجسته پنل را انتخاب کنید.'
          icon={ColorLensRounded}
        >
          <div className='flex flex-wrap items-center gap-3'>
            {accentColorOptions.map((option) => {
              const isSelected =
                formData.primaryColor?.toLowerCase() === option.value.toLowerCase();
              return (
                <button
                  key={option.value}
                  type='button'
                  onClick={() => handleAccentChange(option.value)}
                  title={option.label}
                  aria-label={`رنگ ${option.label}`}
                  aria-pressed={isSelected}
                  className={`relative w-11 h-11 rounded-full border-4 transition duration-150 flex items-center justify-center ${
                    isSelected ? 'border-colorText scale-105' : 'border-transparent hover:scale-105'
                  }`}
                  style={{ backgroundColor: option.value }}
                >
                  {isSelected && <span className='w-3 h-3 rounded-full bg-white shadow-sm'></span>}
                </button>
              );
            })}
            <div className='flex items-center gap-2 mr-1'>
              <input
                type='color'
                value={formData.primaryColor || '#3b82f6'}
                onChange={(e) => handleAccentChange(e.target.value)}
                aria-label='انتخاب رنگ سفارشی'
                className='w-12 h-10 rounded-md border border-colorBorder bg-bgBody cursor-pointer p-1'
              />
              <span
                dir='ltr'
                className='text-xs text-gray-500 dark:text-gray-400 bg-bgBox border border-colorBorder rounded-md px-2 py-1.5'
              >
                {formData.primaryColor || '#3b82f6'}
              </span>
            </div>
          </div>
          <div className='mt-4 p-4 rounded-md bg-bgBody border border-colorBorder flex flex-wrap items-center gap-3'>
            <span className='text-xs text-gray-500 dark:text-gray-400'>پیش‌نمایش رنگ اصلی:</span>
            <button
              type='button'
              className='bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-md text-sm transition duration-200'
            >
              دکمه اصلی
            </button>
            <span className='inline-flex items-center gap-2 text-primary text-sm font-medium'>
              <span className='w-2.5 h-2.5 rounded-full bg-primary'></span>
              متن با رنگ اصلی
            </span>
            <input
              type='text'
              readOnly
              placeholder='پیش‌نمایش فیلد ورودی'
              className='bg-bgBox border-2 border-colorBorder focus:outline-2 outline-primary rounded-md p-2 text-sm'
            />
          </div>
        </SettingsCard>

        <SettingsCard
          title='لوگو'
          description='لوگوی نمایش داده‌شده در پنل مدیریت را تغییر دهید.'
          icon={ImageRounded}
        >
          <LogoUploader
            value={formData.logo}
            onChange={(logo) => setFormData({ ...formData, logo })}
            alt='لوگوی پنل مدیریت'
            emptyText='برای آپلود لوگوی پنل کلیک کنید'
          />
        </SettingsCard>

        <SaveErrorAlert message={saveError} />

        <div className='bg-bgBox border border-colorBorder rounded-md p-3'>
          <SettingsSaveBar saving={saving} onReset={handleReset} />
        </div>
      </form>

      <SettingsToast toast={toast} onClose={dismissToast} />
    </>
  );
}
