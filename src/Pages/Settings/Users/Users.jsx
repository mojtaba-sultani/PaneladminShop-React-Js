import React from 'react';
import ManageAccountsRounded from '@mui/icons-material/ManageAccountsRounded';
import GroupRounded from '@mui/icons-material/GroupRounded';
import AdminPanelSettingsRounded from '@mui/icons-material/AdminPanelSettingsRounded';
import ShieldRounded from '@mui/icons-material/ShieldRounded';
import useSettingsSection from '../useSettingsSection';
import {
  defaultUserSettings,
  getPermissionLabel,
  permissionOptions,
} from '../settingsDefaults';
import {
  SaveErrorAlert,
  SettingsCard,
  SettingsError,
  SettingsLoading,
  SettingsPageHeader,
  SettingsSaveBar,
  SettingsToast,
} from '../Components/SettingsUI';

const statusColor = {
  'تایید شده': 'bg-green-500',
  'در انتظار تایید': 'bg-orange-500',
  'مسدود': 'bg-red-500',
};

export default function Users() {
  const { formData, setFormData, loading, saving, loadError, saveError, toast, dismissToast, save, reset } =
    useSettingsSection('users', defaultUserSettings);

  const updateRegistration = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      registrations: prev.registrations.map((user, i) =>
        i === index ? { ...user, [field]: value } : user
      ),
    }));
  };

  const changeUserRole = (index, roleId) => {
    const role = formData.roles.find((item) => item.id === roleId);
    setFormData((prev) => ({
      ...prev,
      registrations: prev.registrations.map((user, i) =>
        i === index
          ? { ...user, role: roleId, permissions: role ? [...role.permissions] : user.permissions }
          : user
      ),
    }));
  };

  const togglePermission = (index, permissionId) => {
    setFormData((prev) => ({
      ...prev,
      registrations: prev.registrations.map((user, i) => {
        if (i !== index) return user;
        const hasPermission = user.permissions.includes(permissionId);
        return {
          ...user,
          permissions: hasPermission
            ? user.permissions.filter((id) => id !== permissionId)
            : [...user.permissions, permissionId],
        };
      }),
    }));
  };

  const getRoleName = (roleId) =>
    formData.roles.find((role) => role.id === roleId)?.name || 'بدون نقش';

  const handleSubmit = async (e) => {
    e.preventDefault();
    await save(formData, 'تنظیمات کاربران با موفقیت ذخیره شد.');
  };

  if (loading) return <SettingsLoading />;
  if (loadError) return <SettingsError message={loadError.message} />;

  return (
    <>
      <SettingsPageHeader
        icon={ManageAccountsRounded}
        title='مدیریت کاربران'
        description='ثبت‌نامی‌ها، نقش‌ها و سطح دسترسی هر کاربر را مدیریت کنید.'
      />

      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        <SettingsCard
          title='ثبت‌نامی‌ها'
          description='فهرست کاربرانی که در فروشگاه ثبت‌نام کرده‌اند و وضعیت حساب آن‌ها.'
          icon={GroupRounded}
        >
          <div className='flex flex-col gap-3'>
            {formData.registrations.map((user, index) => (
              <div
                key={user.id}
                className='bg-bgBody border border-colorBorder rounded-md p-3 flex flex-col gap-3'
              >
                <div className='flex flex-wrap items-center justify-between gap-3'>
                  <div className='flex items-center gap-3 min-w-0'>
                    <span className='w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold shrink-0'>
                      {user.name?.charAt(0) || '؟'}
                    </span>
                    <div className='min-w-0'>
                      <h4 className='font-bold text-sm text-colorText truncate'>{user.name}</h4>
                      <span className='text-xs text-gray-500 dark:text-gray-400 block truncate'>
                        {user.email}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-md text-xs text-white ${
                      statusColor[user.status] || 'bg-gray-500'
                    }`}
                  >
                    {user.status}
                  </span>
                </div>
                <div className='flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500 dark:text-gray-400'>
                  <span>تاریخ ثبت‌نام: {user.registeredAt}</span>
                  <div className='flex items-center gap-2'>
                    <label htmlFor={`status-${user.id}`}>وضعیت حساب:</label>
                    <select
                      id={`status-${user.id}`}
                      value={user.status}
                      onChange={(e) => updateRegistration(index, 'status', e.target.value)}
                      className='bg-bgBox border border-colorBorder rounded-md px-2 py-1 text-colorText text-xs focus:outline-2 outline-primary'
                    >
                      <option value='تایید شده'>تایید شده</option>
                      <option value='در انتظار تایید'>در انتظار تایید</option>
                      <option value='مسدود'>مسدود</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SettingsCard>

        <SettingsCard
          title='نقش‌ها'
          description='نقش‌های تعریف‌شده در پنل و دسترسی‌های هر نقش.'
          icon={AdminPanelSettingsRounded}
        >
          <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
            {formData.roles.map((role) => {
              const usersCount = formData.registrations.filter((user) => user.role === role.id).length;
              return (
                <div
                  key={role.id}
                  className='bg-bgBody border border-colorBorder rounded-md p-4 flex flex-col gap-3'
                >
                  <div className='flex items-center justify-between gap-2'>
                    <div className='flex items-center gap-2'>
                      <ShieldRounded className='text-primary' fontSize='small' />
                      <h4 className='font-bold text-sm text-colorText'>{role.name}</h4>
                    </div>
                    <span className='text-[11px] bg-bgBox border border-colorBorder px-2 py-1 rounded-md text-gray-500 dark:text-gray-400 whitespace-nowrap'>
                      {usersCount} کاربر
                    </span>
                  </div>
                  <p className='text-xs text-gray-500 dark:text-gray-400 leading-6'>
                    {role.description}
                  </p>
                  <div className='flex flex-wrap gap-1.5'>
                    {role.permissions.map((permissionId) => (
                      <span
                        key={permissionId}
                        className='text-[11px] bg-bgBox border border-colorBorder rounded-md px-2 py-1 text-colorText'
                      >
                        {getPermissionLabel(permissionId)}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </SettingsCard>

        <SettingsCard
          title='سطح دسترسی هر کاربر'
          description='نقش و دسترسی‌های هر کاربر را به‌صورت جداگانه تعیین کنید.'
          icon={ManageAccountsRounded}
        >
          <div className='flex flex-col gap-3'>
            {formData.registrations.map((user, index) => (
              <div
                key={user.id}
                className='bg-bgBody border border-colorBorder rounded-md p-3 flex flex-col gap-3'
              >
                <div className='flex flex-wrap items-center justify-between gap-3'>
                  <div className='min-w-0'>
                    <h4 className='font-bold text-sm text-colorText'>{user.name}</h4>
                    <span className='text-xs text-gray-500 dark:text-gray-400 block'>
                      {user.email} • نقش فعلی: {getRoleName(user.role)}
                    </span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <label
                      htmlFor={`role-${user.id}`}
                      className='text-xs text-gray-500 dark:text-gray-400'
                    >
                      نقش:
                    </label>
                    <select
                      id={`role-${user.id}`}
                      value={user.role}
                      onChange={(e) => changeUserRole(index, e.target.value)}
                      className='bg-bgBox border border-colorBorder rounded-md px-2 py-1 text-colorText text-xs focus:outline-2 outline-primary'
                    >
                      {formData.roles.map((role) => (
                        <option key={role.id} value={role.id}>
                          {role.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <span className='text-xs text-gray-500 dark:text-gray-400 block mb-2'>
                    دسترسی‌های این کاربر:
                  </span>
                  <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2'>
                    {permissionOptions.map((option) => (
                      <label
                        key={option.id}
                        className='flex items-center gap-2 text-xs bg-bgBox border border-colorBorder rounded-md px-2 py-2 cursor-pointer text-colorText'
                      >
                        <input
                          type='checkbox'
                          checked={user.permissions.includes(option.id)}
                          onChange={() => togglePermission(index, option.id)}
                          style={{ accentColor: 'var(--colorPrimary)' }}
                          className='w-4 h-4 shrink-0'
                        />
                        <span>{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SettingsCard>

        <SaveErrorAlert message={saveError} />

        <div className='bg-bgBox border border-colorBorder rounded-md p-3'>
          <SettingsSaveBar saving={saving} onReset={reset} />
        </div>
      </form>

      <SettingsToast toast={toast} onClose={dismissToast} />
    </>
  );
}
