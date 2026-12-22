import React, { useState } from 'react';
import LocalShippingRounded from '@mui/icons-material/LocalShippingRounded';
import PaymentsRounded from '@mui/icons-material/PaymentsRounded';
import AddCircleOutlineRounded from '@mui/icons-material/AddCircleOutlineRounded';
import DeleteOutlineRounded from '@mui/icons-material/DeleteOutlineRounded';
import InputComponent from '../../../Components/InputComponent/InputComponent';
import useSettingsSection from '../useSettingsSection';
import { defaultShippingSettings } from '../settingsDefaults';
import {
  SaveErrorAlert,
  SettingsCard,
  SettingsError,
  SettingsLoading,
  SettingsPageHeader,
  SettingsSaveBar,
  SettingsToast,
  ToggleSwitch,
} from '../Components/SettingsUI';

export default function Shipping() {
  const { formData, setFormData, loading, saving, loadError, saveError, toast, dismissToast, save, reset } =
    useSettingsSection('shipping', defaultShippingSettings);
  const [errors, setErrors] = useState({});

  const updateMethod = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      shippingMethods: prev.shippingMethods.map((method, i) =>
        i === index ? { ...method, [field]: value } : method
      ),
    }));
  };

  const addMethod = () => {
    setFormData((prev) => ({
      ...prev,
      shippingMethods: [
        ...prev.shippingMethods,
        {
          id: `method-${Date.now()}`,
          title: '',
          description: '',
          cost: '0',
          enabled: true,
        },
      ],
    }));
  };

  const removeMethod = (index) => {
    setFormData((prev) => ({
      ...prev,
      shippingMethods: prev.shippingMethods.filter((_, i) => i !== index),
    }));
    setErrors({});
  };

  const validate = () => {
    const newErrors = {};
    if (formData.shippingCost === '' || Number(formData.shippingCost) < 0) {
      newErrors.shippingCost = 'هزینه ارسال را به‌درستی وارد کنید.';
    }
    if (formData.freeShippingThreshold === '' || Number(formData.freeShippingThreshold) < 0) {
      newErrors.freeShippingThreshold = 'سقف ارسال رایگان را به‌درستی وارد کنید.';
    }
    formData.shippingMethods.forEach((method, index) => {
      if (!method.title?.trim()) {
        newErrors[`title-${index}`] = 'عنوان روش ارسال را وارد کنید.';
      }
      if (method.cost === '' || Number(method.cost) < 0) {
        newErrors[`cost-${index}`] = 'هزینه این روش ارسال را به‌درستی وارد کنید.';
      }
    });
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    await save(formData, 'تنظیمات ارسال با موفقیت ذخیره شد.');
  };

  const handleReset = () => {
    reset();
    setErrors({});
  };

  if (loading) return <SettingsLoading />;
  if (loadError) return <SettingsError message={loadError.message} />;

  return (
    <>
      <SettingsPageHeader
        icon={LocalShippingRounded}
        title='تنظیمات ارسال'
        description='هزینه ارسال و روش‌های ارسال سفارش‌ها را مدیریت کنید.'
      />

      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        <SettingsCard
          title='هزینه ارسال'
          description='هزینه پیش‌فرض ارسال و سقفی که بعد از آن ارسال رایگان می‌شود.'
          icon={PaymentsRounded}
        >
          <div className='grid grid-cols-1 md:grid-cols-2 gap-x-4'>
            <div className='flex flex-col'>
              <InputComponent
                titleLabel='هزینه ارسال (تومان)'
                typeInput='number'
                inputVal={formData.shippingCost}
                onChangeInput={(e) => setFormData({ ...formData, shippingCost: e.target.value })}
                placeholder='مثلاً 50000'
              />
              {errors.shippingCost && <span className='text-red-500 text-sm'>{errors.shippingCost}</span>}
            </div>
            <div className='flex flex-col'>
              <InputComponent
                titleLabel='سقف ارسال رایگان (تومان)'
                typeInput='number'
                inputVal={formData.freeShippingThreshold}
                onChangeInput={(e) => setFormData({ ...formData, freeShippingThreshold: e.target.value })}
                placeholder='مثلاً 500000'
              />
              {errors.freeShippingThreshold && (
                <span className='text-red-500 text-sm'>{errors.freeShippingThreshold}</span>
              )}
            </div>
          </div>
          <p className='text-xs text-gray-500 dark:text-gray-400 leading-5 mt-1'>
            اگر مبلغ سفارش از سقف ارسال رایگان بیشتر شود، هزینه ارسال برای مشتری رایگان محاسبه می‌شود.
          </p>
        </SettingsCard>

        <SettingsCard
          title='روش‌های ارسال'
          description='روش‌های ارسال قابل انتخاب برای مشتریان را فعال یا غیرفعال کنید.'
          icon={LocalShippingRounded}
        >
          <div className='flex flex-col gap-3'>
            {formData.shippingMethods.map((method, index) => (
              <div
                key={method.id}
                className='bg-bgBody border border-colorBorder rounded-md p-3 flex flex-col gap-3'
              >
                <div className='flex flex-wrap items-center justify-between gap-3'>
                  <div className='flex items-center gap-2'>
                    <ToggleSwitch
                      checked={method.enabled}
                      onChange={(value) => updateMethod(index, 'enabled', value)}
                      label={`فعال‌سازی ${method.title || 'روش ارسال'}`}
                    />
                    <span className='text-sm text-gray-500 dark:text-gray-400'>
                      {method.enabled ? 'فعال' : 'غیرفعال'}
                    </span>
                  </div>
                  <button
                    type='button'
                    onClick={() => removeMethod(index)}
                    className='flex items-center gap-1 text-red-500 hover:text-red-600 text-sm transition duration-150'
                  >
                    <DeleteOutlineRounded fontSize='small' />
                    حذف روش
                  </button>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-x-4'>
                  <div className='flex flex-col'>
                    <InputComponent
                      titleLabel='عنوان روش ارسال'
                      typeInput='text'
                      inputVal={method.title}
                      onChangeInput={(e) => updateMethod(index, 'title', e.target.value)}
                      placeholder='مثلاً پست پیشتاز'
                    />
                    {errors[`title-${index}`] && (
                      <span className='text-red-500 text-sm'>{errors[`title-${index}`]}</span>
                    )}
                  </div>
                  <div className='flex flex-col'>
                    <InputComponent
                      titleLabel='هزینه این روش (تومان)'
                      typeInput='number'
                      inputVal={method.cost}
                      onChangeInput={(e) => updateMethod(index, 'cost', e.target.value)}
                      placeholder='مثلاً 50000'
                    />
                    {errors[`cost-${index}`] && (
                      <span className='text-red-500 text-sm'>{errors[`cost-${index}`]}</span>
                    )}
                  </div>
                </div>
                <InputComponent
                  titleLabel='توضیحات'
                  typeInput='text'
                  inputVal={method.description}
                  onChangeInput={(e) => updateMethod(index, 'description', e.target.value)}
                  placeholder='مثلاً ارسال ۲ تا ۴ روز کاری'
                />
              </div>
            ))}

            <button
              type='button'
              onClick={addMethod}
              className='flex items-center justify-center gap-2 w-full border-2 border-dashed border-colorBorder rounded-md p-3 text-sm font-medium text-primary hover:border-primary transition duration-150'
            >
              <AddCircleOutlineRounded fontSize='small' />
              افزودن روش ارسال
            </button>
          </div>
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
