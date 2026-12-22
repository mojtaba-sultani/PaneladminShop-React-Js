import { createContext, useCallback, useEffect, useState } from "react";
import { defaultProfile } from "../Pages/Profile/profileDefaults";

const apiurl = import.meta.env.VITE_API_URL;
const ProfileContext = createContext();

export const ProfileProvider = ({ children }) => {
    const [profile, setProfile] = useState(defaultProfile);
    const [profileLoading, setProfileLoading] = useState(true);

    // دریافت اطلاعات کاربر وارد شده از دیتابیس؛ در صورت خطا همان مقادیر پیش‌فرض نمایش داده می‌شود
    const refreshProfile = useCallback(async () => {
        try {
            const response = await fetch(`${apiurl}/profile/profile`);
            if (response.ok) {
                const data = await response.json();
                setProfile({ ...defaultProfile, ...data, id: "profile" });
            }
        } catch {
            // اتصال به سرور برقرار نیست؛ مقادیر پیش‌فرض حفظ می‌شود
        } finally {
            setProfileLoading(false);
        }
    }, []);

    useEffect(() => {
        refreshProfile();
    }, [refreshProfile]);

    const updateProfile = useCallback((data) => {
        setProfile((prev) => ({ ...prev, ...data, id: "profile" }));
    }, []);

    return (
        <ProfileContext.Provider value={{ profile, updateProfile, refreshProfile, profileLoading }}>
            {children}
        </ProfileContext.Provider>
    );
};

export { ProfileContext };
