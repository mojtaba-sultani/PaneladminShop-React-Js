import React, { useState } from 'react';
import SecurityRounded from '@mui/icons-material/SecurityRounded';
import LockResetRounded from '@mui/icons-material/LockResetRounded';
import VisibilityRounded from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRounded from '@mui/icons-material/VisibilityOffRounded';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import CancelRounded from '@mui/icons-material/CancelRounded';
import InfoRounded from '@mui/icons-material/InfoRounded';
import useSettingsSection from '../useSettingsSection';
import { defaultSecuritySettings } from '../settingsDefaults';
import {
  SaveErrorAlert,
  SettingsCard,
  SettingsError,
  SettingsLoading,
  SettingsPageHeader,
  SettingsSaveBar,
  SettingsToast,
} from '../Components/SettingsUI';

const emptyPasswords = { current: '', new: '', confirm: '' };

const getPasswordChecks = (password) => ({
  length: password.length >= 8,
  cases: /[a-z]/.test(password) && /[A-Z]/.test(password),
  number: /\d/.test(password),
  special: /[^A-Za-z0-9]/.test(password),
});

const requirementItems = [
  { key: 'length', label: 'حداقل ۸ کاراکتر' },
  { key: 'cases', label: 'شامل حروف بزرگ و کوچک' },
  { key: 'number', label: 'شامل عدد' },
  { key: 'special', label: 'شامل کاراکتر ویژه (اختیاری)' },
];

function PasswordField({ label, value, onChange, visible, onToggle, placeholder, error }) {
  return (
    <div className='flex flex-col'>
      <label className='mt-2'>{label}</label>
      <div className='relative'>
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete='new-password'
          className='w-full bg-bgBox border-2 focus:outline-2 outline-primary border-colorBorder p-2 pl-10 my-2 rounded-md text-sm text-colorText'
        />
        <button
          type='button'
          onClick={onToggle}
          aria-label={visible ? 'مخفی کردن رمز عبور' : 'نمایش رمز عبور'}
          className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-primary transition duration-150'
        >
          {visible ? <VisibilityOffRounded fontSize='small' /> : <VisibilityRounded fontSize='small' />}
        </button>
      </div>
      {error && <span className='text-red-500 text-sm'>{error}</span>}
    </div>
  );
}

export default function Security() {
  const { formData, loading, saving, loadError, saveError, toast, dismissToast, save } =
    useSettingsSection('security', defaultSecuritySettings);
  const [passwords, setPasswords] = useState(emptyPasswords);
  const [visible, setVisible] = useState({ current: false, new: false, confirm: false });
  const [errors, setErrors] = useState({});

  const checks = getPasswordChecks(passwords.new);
  const score = Object.values(checks).filter(Boolean).length;
  const strengthLabels = ['', 'ضعیف', 'متوسط', 'خوب', 'قوی'];
  const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500'];

  const handlePasswordChange = (field, value) => {
    setPasswords((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!passwords.current) newErrors.current = 'رمز عبور فعلی را وارد کنید.';
    if (!passwords.new) {
      newErrors.new = 'رمز عبور جدید را وارد کنید.';
    } else if (!checks.length) {
      newErrors.new = 'رمز عبور جدید باید حداقل ۸ کاراکتر باشد.';
    } else if (!checks.cases || !checks.number) {
      newErrors.new = 'رمز عبور جدید باید شامل حروف بزرگ، کوچک و عدد باشد.';
    } else if (passwords.new === passwords.current) {
      newErrors.new = 'رمز عبور جدید نباید با رمز عبور فعلی یکسان باشد.';
    }
    if (!passwords.confirm) {
      newErrors.confirm = 'تکرار رمز عبور جدید را وارد کنید.';
    } else if (passwords.confirm !== passwords.new) {
      newErrors.confirm = 'تکرار رمز عبور با رمز عبور جدید مطابقت ندارد.';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    const today = new Date().toLocaleDateString('fa-IR');
    const isSaved = await save(
      { ...formData, lastPasswordChange: today },
      'رمز عبور با موفقیت تغییر کرد.'
    );
    if (isSaved) {
      setPasswords(emptyPasswords);
      setVisible({ current: false, new: false, confirm: false });
      setErrors({});
    }
  };

  const handleClear = () => {
    setPasswords(emptyPasswords);
    setVisible({ current: false, new: false, confirm: false });
    setErrors({});
  };

  if (loading) return <SettingsLoading />;
  if (loadError) return <SettingsError message={loadError.message} />;

  return (
    <>
      <SettingsPageHeader
        icon={SecurityRounded}
        title='امنیت و حریم خصوصی'
        description='رمز عبور حساب کاربری خود را تغییر دهید و امنیت حساب را مدیریت کنید.'
      />

      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        <SettingsCard
          title='تغییر رمز عبور'
          description='برای تغییر رمز عبور، رمز فعلی و رمز عبور جدید خود را وارد کنید.'
          icon={LockResetRounded}
        >
          {formData.lastPasswordChange && (
            <p className='text-xs text-gray-500 dark:text-gray-400 mb-2'>
              آخرین تغییر رمز عبور: {formData.lastPasswordChange}
            </p>
          )}

          <div className='grid grid-cols-1 md:grid-cols-2 gap-x-4'>
            <PasswordField
              label='رمز عبور فعلی'
              value={passwords.current}
              onChange={(e) => handlePasswordChange('current', e.target.value)}
              visible={visible.current}
              onToggle={() => setVisible((prev) => ({ ...prev, current: !prev.current }))}
              placeholder='رمز عبور فعلی خود را وارد کنید'
              error={errors.current}
            />
            <PasswordField
              label='رمز عبور جدید'
              value={passwords.new}
              onChange={(e) => handlePasswordChange('new', e.target.value)}
              visible={visible.new}
              onToggle={() => setVisible((prev) => ({ ...prev, new: !prev.new }))}
              placeholder='رمز عبور جدید را وارد کنید'
              error={errors.new}
            />
            <PasswordField
              label='تکرار رمز عبور جدید'
              value={passwords.confirm}
              onChange={(e) => handlePasswordChange('confirm', e.target.value)}
              visible={visible.confirm}
              onToggle={() => setVisible((prev) => ({ ...prev, confirm: !prev.confirm }))}
              placeholder='رمز عبور جدید را دوباره وارد کنید'
              error={errors.confirm}
            />
          </div>

          <div className='mt-2 bg-bgBody border border-colorBorder rounded-md p-3'>
            <div className='flex flex-wrap items-center justify-between gap-2 mb-2'>
              <span className='text-xs font-medium text-colorText'>قدرت رمز عبور جدید:</span>
              <span className='text-xs text-gray-500 dark:text-gray-400'>
                {passwords.new ? strengthLabels[score] || 'خیلی ضعیف' : 'در انتظار ورود رمز عبور'}
              </span>
            </div>
            <div className='grid grid-cols-4 gap-1.5 mb-3'>
              {[1, 2, 3, 4].map((bar) => (
                <span
                  key={bar}
                  className={`h-1.5 rounded-full ${
                    passwords.new && score >= bar
                      ? strengthColors[Math.max(0, score - 1)]
                      : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                ></span>
              ))}
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
              {requirementItems.map((item) => {
                const passed = checks[item.key];
                return (
                  <span
                    key={item.key}
                    className={`flex items-center gap-1.5 text-xs ${
                      passed ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    {passed ? (
                      <CheckCircleRounded fontSize='inherit' />
                    ) : (
                      <CancelRounded fontSize='inherit' className='opacity-60' />
                    )}
                    {item.label}
                  </span>
                );
              })}
            </div>
          </div>

          <div className='flex items-start gap-2 mt-3 text-xs text-gray-500 dark:text-gray-400 leading-6'>
            <InfoRounded fontSize='small' className='mt-0.5 shrink-0 text-primary' />
            <span>
              برای امنیت بیشتر از رمز عبوری یکتا استفاده کنید که در سایر سرویس‌ها از آن استفاده نکرده‌اید.
            </span>
          </div>
        </SettingsCard>

        <SaveErrorAlert message={saveError} />

        <div className='bg-bgBox border border-colorBorder rounded-md p-3'>
          <SettingsSaveBar
            saving={saving}
            onReset={handleClear}
            resetLabel='پاک کردن'
            saveLabel='تغییر رمز عبور'
          />
        </div>
      </form>

      <SettingsToast toast={toast} onClose={dismissToast} />
    </>
  );
}
