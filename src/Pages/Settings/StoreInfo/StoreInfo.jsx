import React, { useState } from 'react';
import StorefrontRounded from '@mui/icons-material/StorefrontRounded';
import StoreRounded from '@mui/icons-material/StoreRounded';
import ImageRounded from '@mui/icons-material/ImageRounded';
import DescriptionRounded from '@mui/icons-material/DescriptionRounded';
import ContactPhoneRounded from '@mui/icons-material/ContactPhoneRounded';
import LocationOnRounded from '@mui/icons-material/LocationOnRounded';
import InputComponent from '../../../Components/InputComponent/InputComponent';
import TextAreaComponent from '../../../Components/TextAreaComponent/TextAreaComponent';
import useSettingsSection from '../useSettingsSection';
import { defaultStoreSettings } from '../settingsDefaults';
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

export default function StoreInfo() {
  const { formData, setFormData, loading, saving, loadError, saveError, toast, dismissToast, save, reset } =
    useSettingsSection('store', defaultStoreSettings);
  const [submitted, setSubmitted] = useState(false);

  const errors = {};
  if (submitted) {
    if (!formData.storeName?.trim()) errors.storeName = 'نام فروشگاه را وارد کنید.';
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'فرمت ایمیل معتبر نیست.';
    }
    if (!formData.address?.trim()) errors.address = 'آدرس حضوری فروشگاه را وارد کنید.';
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (!formData.storeName?.trim()) return;
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return;
    if (!formData.address?.trim()) return;
    const saved = await save(formData, 'اطلاعات فروشگاه با موفقیت ذخیره شد.');
    if (saved) setSubmitted(false);
  };

  const handleReset = () => {
    reset();
    setSubmitted(false);
  };

  if (loading) return <SettingsLoading />;
  if (loadError) return <SettingsError message={loadError.message} />;

  return (
    <>
      <SettingsPageHeader
        icon={StorefrontRounded}
        title='اطلاعات فروشگاه'
        description='نام، لوگو، توضیحات، اطلاعات تماس و آدرس حضوری فروشگاه را مدیریت کنید.'
      />

      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        <SettingsCard
          title='نام فروشگاه'
          description='نامی که در صفحه اصلی فروشگاه و فاکتورها نمایش داده می‌شود.'
          icon={StoreRounded}
        >
          <InputComponent
            titleLabel='نام فروشگاه'
            typeInput='text'
            inputVal={formData.storeName}
            onChangeInput={(e) => setFormData({ ...formData, storeName: e.target.value })}
            placeholder='نام فروشگاه را وارد کنید'
          />
          {errors.storeName && <span className='text-red-500 text-sm'>{errors.storeName}</span>}
        </SettingsCard>

        <SettingsCard
          title='لوگو'
          description='تصویر لوگوی فروشگاه که در هدر و صفحات نمایش داده می‌شود.'
          icon={ImageRounded}
        >
          <LogoUploader
            value={formData.logo}
            onChange={(logo) => setFormData({ ...formData, logo })}
            alt='لوگوی فروشگاه'
            emptyText='برای آپلود لوگوی فروشگاه کلیک کنید'
          />
        </SettingsCard>

        <SettingsCard
          title='توضیحات'
          description='توضیح کوتاهی درباره فروشگاه، محصولات و خدمات آن.'
          icon={DescriptionRounded}
        >
          <TextAreaComponent
            titleLabel='متن توضیحات'
            rows={4}
            textareaValue={formData.description}
            onChangeTextArea={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder='توضیحات فروشگاه را وارد کنید'
          />
        </SettingsCard>

        <SettingsCard
          title='اطلاعات تماس'
          description='شماره‌ها و راه‌های ارتباطی فروشگاه با مشتریان.'
          icon={ContactPhoneRounded}
        >
          <div className='grid grid-cols-1 md:grid-cols-2 gap-x-4'>
            <InputComponent
              titleLabel='تلفن ثابت'
              typeInput='tel'
              inputVal={formData.phone}
              onChangeInput={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder='مثلاً 021-12345678'
            />
            <InputComponent
              titleLabel='موبایل'
              typeInput='tel'
              inputVal={formData.mobile}
              onChangeInput={(e) => setFormData({ ...formData, mobile: e.target.value })}
              placeholder='مثلاً 09123456789'
            />
            <div className='flex flex-col'>
              <InputComponent
                titleLabel='ایمیل'
                typeInput='email'
                inputVal={formData.email}
                onChangeInput={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder='info@example.com'
              />
              {errors.email && <span className='text-red-500 text-sm'>{errors.email}</span>}
            </div>
            <InputComponent
              titleLabel='وب‌سایت'
              typeInput='url'
              inputVal={formData.website}
              onChangeInput={(e) => setFormData({ ...formData, website: e.target.value })}
              placeholder='https://example.com'
            />
          </div>
        </SettingsCard>

        <SettingsCard
          title='آدرس حضوری'
          description='نشانی فروشگاه و ساعات کاری برای مراجعه حضوری مشتریان.'
          icon={LocationOnRounded}
        >
          <TextAreaComponent
            titleLabel='آدرس فروشگاه'
            rows={3}
            textareaValue={formData.address}
            onChangeTextArea={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder='آدرس کامل فروشگاه را وارد کنید'
          />
          {errors.address && <span className='text-red-500 text-sm'>{errors.address}</span>}
          <InputComponent
            titleLabel='ساعات کاری'
            typeInput='text'
            inputVal={formData.workingHours}
            onChangeInput={(e) => setFormData({ ...formData, workingHours: e.target.value })}
            placeholder='مثلاً شنبه تا پنجشنبه، ۹ تا ۱۸'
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
