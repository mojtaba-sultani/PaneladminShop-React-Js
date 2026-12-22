import React from 'react';
import NotificationsActiveRounded from '@mui/icons-material/NotificationsActiveRounded';
import ShoppingCartRounded from '@mui/icons-material/ShoppingCartRounded';
import SyncAltRounded from '@mui/icons-material/SyncAltRounded';
import ChatRounded from '@mui/icons-material/ChatRounded';
import EmailRounded from '@mui/icons-material/EmailRounded';
import SmsRounded from '@mui/icons-material/SmsRounded';
import NotificationsRounded from '@mui/icons-material/NotificationsRounded';
import useSettingsSection from '../useSettingsSection';
import { defaultNotificationSettings } from '../settingsDefaults';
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

const channels = [
  { key: 'email', label: 'ایمیل', icon: EmailRounded },
  { key: 'sms', label: 'پیامک', icon: SmsRounded },
  { key: 'push', label: 'اعلان مرورگر', icon: NotificationsRounded },
];

function NotificationCard({ title, description, icon: Icon, value, onChange }) {
  return (
    <SettingsCard title={title} description={description} icon={Icon}>
      <div className='flex items-center justify-between gap-3 mb-4'>
        <div>
          <span className='text-sm font-medium text-colorText'>فعال باشد</span>
          <p className='text-xs text-gray-500 dark:text-gray-400 mt-1'>
            دریافت اعلان برای این رویداد
          </p>
        </div>
        <ToggleSwitch
          checked={Boolean(value.enabled)}
          onChange={(enabled) => onChange({ ...value, enabled })}
          label={`فعال‌سازی ${title}`}
        />
      </div>
      <div
        className={`grid grid-cols-1 sm:grid-cols-3 gap-3 ${
          value.enabled ? '' : 'opacity-50'
        }`}
      >
        {channels.map((channel) => {
          const ChannelIcon = channel.icon;
          return (
            <label
              key={channel.key}
              className={`flex items-center gap-2 rounded-md border border-colorBorder bg-bgBody p-3 text-sm text-colorText ${
                value.enabled ? 'cursor-pointer' : 'cursor-not-allowed'
              }`}
            >
              <input
                type='checkbox'
                checked={Boolean(value[channel.key])}
                disabled={!value.enabled}
                onChange={(e) => onChange({ ...value, [channel.key]: e.target.checked })}
                style={{ accentColor: 'var(--colorPrimary)' }}
                className='w-4 h-4 shrink-0'
              />
              <ChannelIcon
                fontSize='small'
                className='text-gray-500 dark:text-gray-400 shrink-0'
              />
              <span>{channel.label}</span>
            </label>
          );
        })}
      </div>
    </SettingsCard>
  );
}

export default function Notifications() {
  const { formData, setFormData, loading, saving, loadError, saveError, toast, dismissToast, save, reset } =
    useSettingsSection('notifications', defaultNotificationSettings);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await save(formData, 'تنظیمات اعلان‌ها با موفقیت ذخیره شد.');
  };

  const handleReset = () => {
    reset();
  };

  if (loading) return <SettingsLoading />;
  if (loadError) return <SettingsError message={loadError.message} />;

  return (
    <>
      <SettingsPageHeader
        icon={NotificationsActiveRounded}
        title='اعلان‌ها'
        description='رویدادهایی که می‌خواهید درباره آن‌ها اعلان دریافت کنید و کانال‌های ارسال هر اعلان را مشخص کنید.'
      />

      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        <NotificationCard
          title='اعلان سفارش جدید'
          description='زمانی که مشتری سفارش جدیدی ثبت می‌کند به شما اطلاع داده شود.'
          icon={ShoppingCartRounded}
          value={formData.newOrder}
          onChange={(value) => setFormData({ ...formData, newOrder: value })}
        />

        <NotificationCard
          title='تغییر وضعیت سفارش'
          description='زمانی که وضعیت سفارش توسط شما یا پشتیبان تغییر می‌کند اطلاع‌رسانی شود.'
          icon={SyncAltRounded}
          value={formData.orderStatusChange}
          onChange={(value) => setFormData({ ...formData, orderStatusChange: value })}
        />

        <NotificationCard
          title='پیام‌ها'
          description='زمانی که مشتری پیام جدیدی در بخش ارتباط با ما ارسال می‌کند مطلع شوید.'
          icon={ChatRounded}
          value={formData.messages}
          onChange={(value) => setFormData({ ...formData, messages: value })}
        />

        <SaveErrorAlert message={saveError} />

        <div className='bg-bgBox border border-colorBorder rounded-md p-3'>
          <SettingsSaveBar saving={saving} onReset={handleReset} />
        </div>
      </form>

      <SettingsToast toast={toast} onClose={dismissToast} />
    </>
  );
}
