import { useEffect, useRef, useState } from 'react';

const apiurl = import.meta.env.VITE_API_URL;

// ادغام مقادیر ذخیره‌شده با مقادیر پیش‌فرض تا اگر فیلدی در دیتابیس نبود، فرم خالی نماند
function mergeDefaults(defaults, data) {
  if (Array.isArray(defaults)) {
    return Array.isArray(data) ? data : defaults;
  }
  if (defaults && typeof defaults === 'object') {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return defaults;
    const result = { ...defaults };
    Object.keys(data).forEach((key) => {
      result[key] = key in defaults ? mergeDefaults(defaults[key], data[key]) : data[key];
    });
    return result;
  }
  return data === undefined || data === null ? defaults : data;
}

export default function useSettingsSection(sectionId, defaultValues, collection = 'settings') {
  const [formData, setFormData] = useState(defaultValues);
  const [savedData, setSavedData] = useState(defaultValues);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState(null);
  const [saveError, setSaveError] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const toastTimer = useRef(null);

  const showToast = (message, type = 'success') => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ show: true, message, type });
    toastTimer.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

  const dismissToast = () => setToast((prev) => ({ ...prev, show: false }));

  useEffect(() => {
    let active = true;
    const fetchSettings = async () => {
      try {
        const response = await fetch(`${apiurl}/${collection}/${sectionId}`);
        if (response.status === 404) {
          if (active) {
            setFormData(defaultValues);
            setSavedData(defaultValues);
          }
          return;
        }
        if (!response.ok) {
          throw new Error(`خطا در دریافت اطلاعات: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        const merged = { ...mergeDefaults(defaultValues, data), id: sectionId };
        if (active) {
          setFormData(merged);
          setSavedData(merged);
        }
      } catch (error) {
        if (active) setLoadError(error);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchSettings();
    return () => {
      active = false;
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, [sectionId, defaultValues, collection]);

  const save = async (data = formData, successMessage = 'تغییرات با موفقیت ذخیره شد.') => {
    setSaving(true);
    setSaveError(null);
    try {
      const dataToSave = { ...data, id: sectionId };
      let response = await fetch(`${apiurl}/${collection}/${sectionId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSave),
      });
      // اگر سند این بخش هنوز در دیتابیس ساخته نشده باشد، با POST ساخته می‌شود
      if (response.status === 404) {
        response = await fetch(`${apiurl}/${collection}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(dataToSave),
        });
      }
      if (!response.ok) {
        throw new Error(`خطا در ذخیره اطلاعات: ${response.status} ${response.statusText}`);
      }
      const saved = await response.json();
      const merged = { ...mergeDefaults(defaultValues, saved), id: sectionId };
      setFormData(merged);
      setSavedData(merged);
      showToast(successMessage, 'success');
      return true;
    } catch (error) {
      setSaveError(error.message || 'خطا در ذخیره اطلاعات');
      showToast('ذخیره تغییرات با خطا مواجه شد.', 'error');
      return false;
    } finally {
      setSaving(false);
    }
  };

  const reset = () => {
    setFormData(savedData);
    setSaveError(null);
    return savedData;
  };

  return {
    formData,
    setFormData,
    savedData,
    loading,
    saving,
    loadError,
    saveError,
    toast,
    showToast,
    dismissToast,
    save,
    reset,
  };
}
