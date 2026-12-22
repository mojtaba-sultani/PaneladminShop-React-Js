import React, { useId, useState } from 'react';
import { BsCloudUploadFill } from 'react-icons/bs';
import ModalValidation from '../../../Components/ModalValidation/ModalValidation';

export default function LogoUploader({
  value,
  onChange,
  alt = 'لوگو',
  emptyText = 'برای آپلود تصویر کلیک کنید',
}) {
  const inputId = useId();
  const [openModal, setOpenModal] = useState(false);
  const [fileError, setFileError] = useState('');

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFileError('فقط فایل تصویری مجاز است.');
      e.target.value = '';
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setFileError('حجم تصویر نباید بیشتر از ۲ مگابایت باشد.');
      e.target.value = '';
      return;
    }
    setFileError('');
    const reader = new FileReader();
    reader.onloadend = () => {
      onChange(reader.result);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className='flex flex-col gap-2'>
      <input id={inputId} type='file' accept='image/*' className='hidden' onChange={handleFile} />
      {value ? (
        <div className='flex flex-col md:flex-row md:items-center gap-4'>
          <div className='bg-bgBody border border-colorBorder rounded-md p-3 flex items-center justify-center w-fit max-w-full'>
            <img
              src={value}
              alt={alt}
              className='max-h-32 max-w-full object-contain rounded-sm'
            />
          </div>
          <div className='flex flex-wrap gap-2'>
            <label
              htmlFor={inputId}
              className='cursor-pointer bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-2 rounded-md transition duration-200'
            >
              تغییر تصویر
            </label>
            <button
              type='button'
              onClick={() => setOpenModal(true)}
              className='bg-gray-500 hover:bg-gray-600 text-white text-sm px-3 py-2 rounded-md transition duration-200'
            >
              مشاهده
            </button>
            <button
              type='button'
              onClick={() => onChange('')}
              className='bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-2 rounded-md transition duration-200'
            >
              حذف
            </button>
          </div>
        </div>
      ) : (
        <label
          htmlFor={inputId}
          className='flex flex-col items-center justify-center gap-2 w-full min-h-[160px] border-2 border-dashed border-colorBorder rounded-md bg-bgBody cursor-pointer hover:border-primary transition duration-200 text-center p-4'
        >
          <BsCloudUploadFill className='w-10 h-10 text-primary' />
          <span className='text-sm font-medium text-colorText'>{emptyText}</span>
          <span className='text-xs text-gray-500 dark:text-gray-400'>
            فرمت‌های PNG، JPG یا SVG - حداکثر ۲ مگابایت
          </span>
        </label>
      )}
      {fileError && <span className='text-red-500 text-sm'>{fileError}</span>}
      {openModal && (
        <ModalValidation
          type='image'
          isOpen={openModal}
          content={value}
          onClose={() => setOpenModal(false)}
        />
      )}
    </div>
  );
}
