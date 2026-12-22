import React, { useContext, useState } from 'react';
import AccountCircleRounded from '@mui/icons-material/AccountCircleRounded';
import PersonRounded from '@mui/icons-material/PersonRounded';
import AdminPanelSettingsRounded from '@mui/icons-material/AdminPanelSettingsRounded';
import WorkOutlineRounded from '@mui/icons-material/WorkOutlineRounded';
import AlternateEmailRounded from '@mui/icons-material/AlternateEmailRounded';
import RestartAltRounded from '@mui/icons-material/RestartAltRounded';
import SaveRounded from '@mui/icons-material/SaveRounded';
import InfoRounded from '@mui/icons-material/InfoRounded';
import InputComponent from '../../Components/InputComponent/InputComponent';
import { ProfileContext } from '../../Contexts/ProfileContext';
import useSettingsSection from '../Settings/useSettingsSection';
import {
  SaveErrorAlert,
  SettingsCard,
  SettingsError,
  SettingsLoading,
  SettingsPageHeader,
  SettingsToast,
} from '../Settings/Components/SettingsUI';
import ProfileAvatar from './Components/ProfileAvatar';
import {
  defaultProfile,
  profileRoleOptions,
  profileStatusOptions,
  profileStatusStyles,
} from './profileDefaults';

const TEXT_FIELDS = ['fullName', 'email', 'phone', 'username'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^09\d{9}$/;
const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,20}$/;
const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

// تبدیل ارقام فارسی/عربی به انگلیسی برای فیلد شماره موبایل
const normalizeDigits = (value) =>
  value
    .replace(/[۰-۹]/g, (digit) => String(PERSIAN_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit)));

const validateProfile = (data) => {
  const newErrors = {};
  if (!data.fullName) {
    newErrors.fullName = 'نام و نام خانوادگی را وارد کنید.';
  } else if (data.fullName.length < 3) {
    newErrors.fullName = 'نام و نام خانوادگی باید حداقل ۳ کاراکتر باشد.';
  }
  if (!data.email) {
    newErrors.email = 'ایمیل را وارد کنید.';
  } else if (!EMAIL_PATTERN.test(data.email)) {
    newErrors.email = 'فرمت ایمیل معتبر نیست.';
  }
  if (!data.phone) {
    newErrors.phone = 'شماره موبایل را وارد کنید.';
  } else if (!PHONE_PATTERN.test(data.phone)) {
    newErrors.phone = 'شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.';
  }
  if (!data.username) {
    newErrors.username = 'نام کاربری را وارد کنید.';
  } else if (!USERNAME_PATTERN.test(data.username)) {
    newErrors.username = 'نام کاربری باید ۳ تا ۲۰ کاراکتر انگلیسی، عدد یا _ باشد.';
  }
  if (!data.role) newErrors.role = 'نقش کاربر را انتخاب کنید.';
  if (!data.accountStatus) newErrors.accountStatus = 'وضعیت حساب را انتخاب کنید.';
  return newErrors;
};

function ProfileSelect({ label, value, onChange, options, error, hint }) {
  return (
    <div className='flex flex-col'>
      <label className='mt-2'>{label}</label>
      <select
        value={value}
        onChange={onChange}
        className='w-full bg-bgBox border-2 border-colorBorder focus:outline-2 outline-primary p-2 my-2 rounded-md text-sm text-colorText cursor-pointer'
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hint && !error && (
        <span className='text-[11px] leading-5 text-gray-500 dark:text-gray-400'>{hint}</span>
      )}
      {error && <span className='text-red-500 text-sm'>{error}</span>}
    </div>
  );
}

export default function Profile() {
  const { updateProfile } = useContext(ProfileContext);
  const {
    formData,
    setFormData,
    savedData,
    loading,
    saving,
    loadError,
    saveError,
    toast,
    dismissToast,
    save,
    reset,
  } = useSettingsSection('profile', defaultProfile, 'profile');
  const [errors, setErrors] = useState({});

  // دکمه ویرایش فقط زمانی فعال است که حداقل یکی از فیلدها با اطلاعات ذخیره‌شده تفاوت داشته باشد
  const isDirty =
    TEXT_FIELDS.some(
      (field) => (formData[field] ?? '').trim() !== (savedData[field] ?? '').trim()
    ) ||
    (formData.role ?? '') !== (savedData.role ?? '') ||
    (formData.accountStatus ?? '') !== (savedData.accountStatus ?? '') ||
    (formData.avatar ?? '') !== (savedData.avatar ?? '');

  const statusStyle = profileStatusStyles[formData.accountStatus] || profileStatusStyles['فعال'];

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isDirty || saving) return;

    const cleaned = {
      ...formData,
      fullName: formData.fullName?.trim() || '',
      email: formData.email?.trim() || '',
      phone: formData.phone?.trim() || '',
      username: formData.username?.trim() || '',
    };

    const newErrors = validateProfile(cleaned);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const isSaved = await save(cleaned, 'اطلاعات پروفایل با موفقیت ذخیره شد.');
    if (isSaved) {
      updateProfile({ ...defaultProfile, ...cleaned, id: 'profile' });
      setErrors({});
    }
  };

  const handleReset = () => {
    reset();
    setErrors({});
  };

  return (
    <div className='p-3 w-full text-colorText'>
      <div className='max-w-4xl mx-auto'>
        <SettingsPageHeader
          icon={AccountCircleRounded}
          title='پروفایل کاربری'
          description='مشاهده و ویرایش اطلاعات شخصی و اطلاعات حساب کاربری شما در پنل مدیریت'
        />

        {loading ? (
          <SettingsLoading />
        ) : loadError ? (
          <SettingsError message={loadError.message} />
        ) : (
          <form onSubmit={handleSubmit} noValidate className='flex flex-col gap-4'>
            {/* بخش تصویر پروفایل، نام و سمت کاربر */}
            <section className='bg-bgBox border border-colorBorder rounded-md overflow-hidden'>
              <div className='h-1.5 bg-gradient-to-l from-primary to-primary-hover'></div>
              <div className='p-4 md:p-6 flex flex-col md:flex-row items-center gap-5 md:gap-7'>
                <ProfileAvatar
                  value={formData.avatar}
                  onChange={(avatar) => updateField('avatar', avatar)}
                  name={formData.fullName}
                />

                <div className='flex-1 min-w-0 text-center md:text-right w-full'>
                  <div className='flex flex-col md:flex-row md:flex-wrap md:items-center gap-2 justify-center md:justify-start'>
                    <h2 className='text-lg md:text-2xl font-bold text-colorText break-words'>
                      {formData.fullName?.trim() || 'کاربر بدون نام'}
                    </h2>
                    <span
                      className={`inline-flex items-center justify-center gap-1.5 self-center px-2.5 py-1 rounded-full border text-[11px] font-medium ${statusStyle.badge}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`}></span>
                      {formData.accountStatus || 'نامشخص'}
                    </span>
                  </div>

                  <div className='flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-1.5 mt-2.5 text-xs md:text-sm'>
                    <span className='inline-flex items-center gap-1.5 text-gray-500 dark:text-gray-400'>
                      <WorkOutlineRounded sx={{ fontSize: 17 }} className='text-primary' />
                      سمت:
                      <span className='font-semibold text-colorText'>
                        {formData.role || 'نامشخص'}
                      </span>
                    </span>
                    <span className='inline-flex items-center gap-1.5 text-gray-500 dark:text-gray-400'>
                      <AlternateEmailRounded sx={{ fontSize: 16 }} className='text-primary' />
                      <span className='font-medium text-colorText' dir='ltr'>
                        {formData.username || '—'}
                      </span>
                    </span>
                  </div>

                  <p className='text-xs text-gray-500 dark:text-gray-400 leading-6 mt-3 max-w-xl mx-auto md:mx-0'>
                    اطلاعات شخصی و حساب کاربری خود را در این صفحه مشاهده و در صورت نیاز ویرایش
                    کنید. پس از ایجاد تغییر، دکمه «ویرایش اطلاعات پروفایل» فعال می‌شود.
                  </p>
                </div>
              </div>
            </section>

            {/* بخش اول: اطلاعات شخصی */}
            <SettingsCard
              title='اطلاعات شخصی'
              description='نام و نام خانوادگی، ایمیل، شماره موبایل و نام کاربری خود را ویرایش کنید.'
              icon={PersonRounded}
            >
              <div className='grid grid-cols-1 md:grid-cols-2 gap-x-4'>
                <div className='flex flex-col'>
                  <InputComponent
                    titleLabel='نام و نام خانوادگی'
                    typeInput='text'
                    inputVal={formData.fullName}
                    onChangeInput={(e) => updateField('fullName', e.target.value)}
                    placeholder='نام و نام خانوادگی خود را وارد کنید'
                  />
                  {errors.fullName && (
                    <span className='text-red-500 text-sm'>{errors.fullName}</span>
                  )}
                </div>

                <div className='flex flex-col'>
                  <InputComponent
                    titleLabel='ایمیل'
                    typeInput='email'
                    inputVal={formData.email}
                    onChangeInput={(e) => updateField('email', e.target.value)}
                    placeholder='example@email.com'
                  />
                  {errors.email && <span className='text-red-500 text-sm'>{errors.email}</span>}
                </div>

                <div className='flex flex-col'>
                  <InputComponent
                    titleLabel='شماره موبایل'
                    typeInput='tel'
                    inputVal={formData.phone}
                    onChangeInput={(e) =>
                      updateField(
                        'phone',
                        normalizeDigits(e.target.value)
                          .replace(/[^\d]/g, '')
                          .slice(0, 11)
                      )
                    }
                    placeholder='09123456789'
                  />
                  {errors.phone && <span className='text-red-500 text-sm'>{errors.phone}</span>}
                </div>

                <div className='flex flex-col'>
                  <InputComponent
                    titleLabel='نام کاربری'
                    typeInput='text'
                    inputVal={formData.username}
                    onChangeInput={(e) =>
                      updateField('username', e.target.value.replace(/\s/g, ''))
                    }
                    placeholder='مثلاً leonardo'
                  />
                  {errors.username && (
                    <span className='text-red-500 text-sm'>{errors.username}</span>
                  )}
                </div>
              </div>
            </SettingsCard>

            {/* بخش دوم: اطلاعات حساب */}
            <SettingsCard
              title='اطلاعات حساب'
              description='نقش کاربر و وضعیت حساب خود را در پنل مدیریت مشخص کنید.'
              icon={AdminPanelSettingsRounded}
            >
              <div className='grid grid-cols-1 md:grid-cols-2 gap-x-4'>
                <ProfileSelect
                  label='نقش کاربر'
                  value={formData.role}
                  onChange={(e) => updateField('role', e.target.value)}
                  options={profileRoleOptions}
                  error={errors.role}
                  hint='نقش کاربر سطح دسترسی شما در پنل مدیریت را مشخص می‌کند.'
                />
                <ProfileSelect
                  label='وضعیت حساب'
                  value={formData.accountStatus}
                  onChange={(e) => updateField('accountStatus', e.target.value)}
                  options={profileStatusOptions}
                  error={errors.accountStatus}
                  hint='وضعیت فعلی حساب کاربری شما در سیستم.'
                />
              </div>

              <div className='mt-2 flex items-start gap-2 text-xs text-gray-500 dark:text-gray-400 leading-6'>
                <InfoRounded fontSize='small' className='mt-0.5 shrink-0 text-primary' />
                <span>
                  تغییرات این بخش بلافاصله پس از ذخیره، در اطلاعات حساب کاربری شما اعمال می‌شود.
                </span>
              </div>
            </SettingsCard>

            <SaveErrorAlert message={saveError} />

            {/* نوار وضعیت و دکمه‌های لغو تغییرات / ویرایش اطلاعات پروفایل */}
            <div className='bg-bgBox border border-colorBorder rounded-md p-3 md:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3'>
              <p className='text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2 leading-5'>
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${isDirty ? 'bg-amber-500' : 'bg-green-500'}`}
                ></span>
                {isDirty
                  ? 'تغییرات ذخیره‌نشده دارید. برای اعمال، دکمه «ویرایش اطلاعات پروفایل» را بزنید.'
                  : 'اطلاعات پروفایل با آخرین مقادیر ذخیره‌شده یکسان است.'}
              </p>

              <div className='flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-3 shrink-0'>
                <button
                  type='button'
                  onClick={handleReset}
                  disabled={!isDirty || saving}
                  className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium border transition duration-200 ${
                    !isDirty || saving
                      ? 'border-colorBorder bg-orange-500 text-gray-400 dark:text-white opacity-50 cursor-not-allowed'
                      : 'border-colorBorder bg-orange-500 text-white hover:bg-orange-700'
                  }`}
                >
                  <RestartAltRounded fontSize='small' />
                  لغو تغییرات
                </button>

                <button
                  type='submit'
                  disabled={!isDirty || saving}
                  className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-md text-sm font-medium text-white transition duration-200 ${
                    saving
                      ? 'bg-primary opacity-80 cursor-wait'
                      : isDirty
                        ? 'bg-primary hover:bg-primary-hover shadow-sm'
                        : 'bg-primary opacity-45 cursor-not-allowed'
                  }`}
                >
                  {saving ? (
                    <span className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin'></span>
                  ) : (
                    <SaveRounded fontSize='small' />
                  )}
                  {saving ? 'در حال ذخیره...' : 'ویرایش اطلاعات پروفایل'}
                </button>
              </div>
            </div>
          </form>
        )}

        <SettingsToast toast={toast} onClose={dismissToast} />
      </div>
    </div>
  );
}
