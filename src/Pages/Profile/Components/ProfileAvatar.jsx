import React, { useId, useState } from 'react';
import PersonRounded from '@mui/icons-material/PersonRounded';
import PhotoCameraRounded from '@mui/icons-material/PhotoCameraRounded';
import UploadRounded from '@mui/icons-material/UploadRounded';
import DeleteOutlineRounded from '@mui/icons-material/DeleteOutlineRounded';

const MAX_FILE_SIZE = 2 * 1024 * 1024;

export default function ProfileAvatar({ value, onChange, name }) {
  const inputId = useId();
  const [fileError, setFileError] = useState('');

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFileError('فقط فایل تصویری مجاز است.');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setFileError('حجم تصویر نباید بیشتر از ۲ مگابایت باشد.');
      e.target.value = '';
      return;
    }
    setFileError('');
    const reader = new FileReader();
    reader.onloadend = () => onChange(reader.result);
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRemove = () => {
    onChange('');
    setFileError('');
  };

  return (
    <div className='flex flex-col items-center shrink-0'>
      <input id={inputId} type='file' accept='image/*' className='hidden' onChange={handleFile} />

      <div className='relative'>
        <div className='w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-bgBox ring-2 ring-primary shadow-md overflow-hidden bg-bgBox flex items-center justify-center'>
          {value ? (
            <img src={value} alt={name || 'تصویر پروفایل'} className='w-full h-full object-cover' />
          ) : (
            <PersonRounded className='text-primary' sx={{ fontSize: 66 }} titleAccess='تصویر پیش‌فرض پروفایل' />
          )}
        </div>

        {/* آیکون کوچک دوربین روی تصویر پروفایل */}
        <label
          htmlFor={inputId}
          title='تغییر تصویر پروفایل'
          className='absolute bottom-0 left-0 w-8 h-8 rounded-full bg-primary text-white border-2 border-bgBox flex items-center justify-center shadow cursor-pointer hover:bg-primary-hover transition duration-150'
        >
          <PhotoCameraRounded sx={{ fontSize: 17 }} />
          <span className='sr-only'>تغییر تصویر پروفایل</span>
        </label>
      </div>

      {/* نوار زیر تصویر پروفایل برای تغییر عکس */}
      <label
        htmlFor={inputId}
        className='mt-3 inline-flex items-center justify-center gap-1.5 min-w-[132px] cursor-pointer rounded-full border border-colorBorder bg-bgBody px-3 py-1.5 text-[11px] font-medium text-colorText hover:border-primary hover:text-primary transition duration-150'
      >
        <UploadRounded sx={{ fontSize: 14 }} />
        تغییر عکس پروفایل
      </label>

      {value && (
        <button
          type='button'
          onClick={handleRemove}
          className='mt-2 inline-flex items-center gap-1 text-[11px] text-red-500 hover:text-red-600 transition duration-150'
        >
          <DeleteOutlineRounded sx={{ fontSize: 14 }} />
          حذف عکس
        </button>
      )}

      {fileError && (
        <span className='text-red-500 text-[11px] mt-2 text-center leading-5'>{fileError}</span>
      )}
    </div>
  );
}
