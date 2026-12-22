import React from 'react';
import Toast from '../../../Components/Toast/Toast';
import ErrorOutlineRounded from '@mui/icons-material/ErrorOutlineRounded';
import RefreshRounded from '@mui/icons-material/RefreshRounded';
import SaveRounded from '@mui/icons-material/SaveRounded';

export function SettingsLoading() {
  return (
    <div className='bg-bgBox border border-colorBorder rounded-md p-10 flex flex-col items-center justify-center gap-3 text-colorText min-h-[280px]'>
      <span className='w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin'></span>
      <span className='text-sm font-medium'>در حال بارگذاری...</span>
    </div>
  );
}

export function SettingsError({ message }) {
  return (
    <div className='bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-md p-5 flex flex-col items-center justify-center gap-2 text-center min-h-[200px]'>
      <ErrorOutlineRounded fontSize='large' />
      <span className='text-sm font-medium'>{message || 'خطا در دریافت اطلاعات'}</span>
    </div>
  );
}

export function SettingsPageHeader({ icon: Icon, title, description }) {
  return (
    <div className='flex items-start gap-3 mb-4'>
      <span className='w-11 h-11 rounded-md bg-primary text-white flex items-center justify-center shrink-0 shadow-sm'>
        {Icon && <Icon />}
      </span>
      <div className='min-w-0'>
        <h2 className='text-lg md:text-xl font-bold text-colorText'>{title}</h2>
        <p className='text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1 leading-6'>{description}</p>
      </div>
    </div>
  );
}

export function SettingsCard({ title, description, icon: Icon, children, className = '' }) {
  return (
    <section className={`bg-bgBox border border-colorBorder rounded-md p-4 ${className}`}>
      {(title || description) && (
        <div className='flex items-start gap-2 mb-4 pb-3 border-b border-colorBorder'>
          {Icon && (
            <span className='text-primary mt-0.5 shrink-0'>
              <Icon fontSize='small' />
            </span>
          )}
          <div className='min-w-0'>
            {title && <h3 className='font-bold text-base text-colorText'>{title}</h3>}
            {description && (
              <p className='text-xs text-gray-500 dark:text-gray-400 mt-1 leading-5'>{description}</p>
            )}
          </div>
        </div>
      )}
      {children}
    </section>
  );
}

export function ToggleSwitch({ checked, onChange, label }) {
  return (
    <button
      type='button'
      role='switch'
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 focus:outline-2 outline-primary ${
        checked ? 'bg-primary justify-end' : 'bg-gray-300 dark:bg-gray-600 justify-start'
      }`}
    >
      <span className='h-5 w-5 rounded-full bg-white shadow-sm'></span>
    </button>
  );
}

export function SettingsSaveBar({ saving, onReset, resetLabel = 'بازنشانی', saveLabel = 'ذخیره تغییرات' }) {
  return (
    <div className='flex flex-wrap items-center justify-end gap-3'>
      {onReset && (
        <button
          type='button'
          onClick={onReset}
          disabled={saving}
          className='flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed'
        >
          <RefreshRounded fontSize='small' />
          {resetLabel}
        </button>
      )}
      <button
        type='submit'
        disabled={saving}
        className='flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-2 rounded-md transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed'
      >
        {saving ? (
          <span className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin'></span>
        ) : (
          <SaveRounded fontSize='small' />
        )}
        {saving ? 'در حال ذخیره...' : saveLabel}
      </button>
    </div>
  );
}

export function SaveErrorAlert({ message }) {
  if (!message) return null;
  return (
    <div className='flex items-center gap-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-md p-3 text-sm'>
      <ErrorOutlineRounded fontSize='small' />
      <span>{message}</span>
    </div>
  );
}

export function SettingsToast({ toast, onClose }) {
  return (
    <Toast
      isShowToast={toast.show}
      bgNotifiction={toast.type === 'error' ? 'bg-red-500' : 'bg-green-500'}
      message={toast.message}
      type={toast.type}
      onclose={onClose}
    />
  );
}
