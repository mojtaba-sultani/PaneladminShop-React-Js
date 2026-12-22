import React, { useState } from 'react';
import PaymentRounded from '@mui/icons-material/PaymentRounded';
import CreditCardRounded from '@mui/icons-material/CreditCardRounded';
import AccountBalanceWalletRounded from '@mui/icons-material/AccountBalanceWalletRounded';
import ReceiptLongRounded from '@mui/icons-material/ReceiptLongRounded';
import InputComponent from '../../../Components/InputComponent/InputComponent';
import TextAreaComponent from '../../../Components/TextAreaComponent/TextAreaComponent';
import useSettingsSection from '../useSettingsSection';
import { defaultPaymentSettings } from '../settingsDefaults';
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

const statusColorMap = {
  green: 'bg-green-500',
  orange: 'bg-orange-500',
  red: 'bg-red-500',
  blue: 'bg-blue-500',
  gray: 'bg-gray-500',
};

export default function Payment() {
  const { formData, setFormData, loading, saving, loadError, saveError, toast, dismissToast, save, reset } =
    useSettingsSection('payment', defaultPaymentSettings);
  const [errors, setErrors] = useState({});

  const updateGateway = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      gateways: prev.gateways.map((gateway, i) =>
        i === index ? { ...gateway, [field]: value } : gateway
      ),
    }));
  };

  const updateCashOnDelivery = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      cashOnDelivery: { ...prev.cashOnDelivery, [field]: value },
    }));
  };

  const updateTransactionStatus = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      transactionStatuses: prev.transactionStatuses.map((status, i) =>
        i === index ? { ...status, [field]: value } : status
      ),
    }));
  };

  const validate = () => {
    const newErrors = {};
    formData.gateways.forEach((gateway, index) => {
      if (gateway.enabled && !gateway.merchantId?.trim()) {
        newErrors[`gateway-${index}`] = 'مرچنت کد درگاه فعال را وارد کنید.';
      }
    });
    if (
      formData.cashOnDelivery.enabled &&
      (formData.cashOnDelivery.fee === '' || Number(formData.cashOnDelivery.fee) < 0)
    ) {
      newErrors.cashFee = 'هزینه اضافی پرداخت نقدی را به‌درستی وارد کنید.';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    await save(formData, 'تنظیمات پرداخت با موفقیت ذخیره شد.');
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
        icon={PaymentRounded}
        title='تنظیمات پرداخت'
        description='درگاه‌های پرداخت، پرداخت نقدی و وضعیت تراکنش‌ها را مدیریت کنید.'
      />

      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        <SettingsCard
          title='درگاه پرداخت'
          description='درگاه‌های پرداخت آنلاین فعال را مدیریت کنید و شناسه پذیرنده هر درگاه را وارد نمایید.'
          icon={CreditCardRounded}
        >
          <div className='flex flex-col gap-3'>
            {formData.gateways.map((gateway, index) => (
              <div
                key={gateway.id}
                className='bg-bgBody border border-colorBorder rounded-md p-3 flex flex-col gap-2'
              >
                <div className='flex flex-wrap items-center justify-between gap-3'>
                  <div className='flex items-center gap-3'>
                    <span
                      className={`w-10 h-10 rounded-md flex items-center justify-center shrink-0 ${
                        gateway.enabled ? 'bg-primary text-white' : 'bg-bgBox text-gray-500 border border-colorBorder'
                      }`}
                    >
                      <CreditCardRounded fontSize='small' />
                    </span>
                    <div>
                      <h4 className='font-bold text-sm text-colorText'>{gateway.name}</h4>
                      <span className='text-xs text-gray-500 dark:text-gray-400'>
                        {gateway.enabled ? 'درگاه فعال' : 'درگاه غیرفعال'}
                      </span>
                    </div>
                  </div>
                  <ToggleSwitch
                    checked={gateway.enabled}
                    onChange={(value) => updateGateway(index, 'enabled', value)}
                    label={`فعال‌سازی ${gateway.name}`}
                  />
                </div>
                <div className='flex flex-col'>
                  <InputComponent
                    titleLabel='مرچنت کد / شناسه پذیرنده'
                    typeInput='text'
                    inputVal={gateway.merchantId}
                    onChangeInput={(e) => updateGateway(index, 'merchantId', e.target.value)}
                    placeholder={`مرچنت کد ${gateway.name} را وارد کنید`}
                  />
                  {errors[`gateway-${index}`] && (
                    <span className='text-red-500 text-sm'>{errors[`gateway-${index}`]}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </SettingsCard>

        <SettingsCard
          title='پرداخت نقدی'
          description='امکان پرداخت نقدی هنگام تحویل سفارش را برای مشتریان فراهم کنید.'
          icon={AccountBalanceWalletRounded}
        >
          <div className='flex items-center justify-between gap-3 mb-3'>
            <div>
              <span className='text-sm font-medium text-colorText'>فعال‌سازی پرداخت در محل</span>
              <p className='text-xs text-gray-500 dark:text-gray-400 mt-1'>
                مشتری می‌تواند مبلغ سفارش را هنگام تحویل به مأمور ارسال پرداخت کند.
              </p>
            </div>
            <ToggleSwitch
              checked={formData.cashOnDelivery.enabled}
              onChange={(value) => updateCashOnDelivery('enabled', value)}
              label='فعال‌سازی پرداخت نقدی'
            />
          </div>
          <div className={`flex flex-col gap-2 ${formData.cashOnDelivery.enabled ? '' : 'opacity-50'}`}>
            <div className='flex flex-col md:max-w-xs'>
              <InputComponent
                titleLabel='هزینه اضافی پرداخت نقدی (تومان)'
                typeInput='number'
                inputVal={formData.cashOnDelivery.fee}
                onChangeInput={(e) => updateCashOnDelivery('fee', e.target.value)}
                placeholder='مثلاً 0'
              />
              {errors.cashFee && <span className='text-red-500 text-sm'>{errors.cashFee}</span>}
            </div>
            <TextAreaComponent
              titleLabel='توضیحات پرداخت نقدی'
              rows={3}
              textareaValue={formData.cashOnDelivery.description}
              onChangeTextArea={(e) => updateCashOnDelivery('description', e.target.value)}
              placeholder='توضیحاتی که به مشتری نمایش داده می‌شود'
            />
          </div>
        </SettingsCard>

        <SettingsCard
          title='وضعیت تراکنش‌ها'
          description='وضعیت‌هایی که برای تراکنش‌های پرداخت نمایش داده می‌شود را مدیریت کنید.'
          icon={ReceiptLongRounded}
        >
          <div className='flex flex-col gap-3'>
            {formData.transactionStatuses.map((status, index) => (
              <div
                key={status.id}
                className='flex flex-wrap items-center justify-between gap-3 bg-bgBody border border-colorBorder rounded-md p-3'
              >
                <div className='flex items-center gap-2 min-w-0'>
                  <span
                    className={`w-3 h-3 rounded-full shrink-0 ${
                      statusColorMap[status.color] || statusColorMap.gray
                    }`}
                  ></span>
                  <input
                    type='text'
                    value={status.label}
                    onChange={(e) => updateTransactionStatus(index, 'label', e.target.value)}
                    aria-label='عنوان وضعیت تراکنش'
                    className='bg-transparent border-b border-colorBorder focus:outline-none focus:border-primary text-sm font-medium text-colorText min-w-0 w-40'
                  />
                </div>
                <div className='flex items-center gap-2'>
                  <span className='text-xs text-gray-500 dark:text-gray-400'>
                    {status.enabled ? 'فعال' : 'غیرفعال'}
                  </span>
                  <ToggleSwitch
                    checked={status.enabled}
                    onChange={(value) => updateTransactionStatus(index, 'enabled', value)}
                    label={`فعال‌سازی وضعیت ${status.label}`}
                  />
                </div>
              </div>
            ))}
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
