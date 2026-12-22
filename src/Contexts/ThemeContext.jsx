import { createContext, useEffect, useState } from "react";


const ThemeContext = createContext();
// همان آبی اصلی سایت (Tailwind blue-500) که در هدر و دکمه‌ها استفاده شده است
const DEFAULT_ACCENT_COLOR = '#3b82f6';
const DEFAULT_ACCENT_HOVER = '#2563eb';
// رنگ پیش‌فرض قبلی که ممکن است در localStorage کاربران ذخیره شده باشد
const LEGACY_ACCENT_COLOR = '#3c8dbc';

const getInitialAccentColor = () => {
    const stored = localStorage.getItem("accentColor");
    if (!stored || stored.toLowerCase() === LEGACY_ACCENT_COLOR) return DEFAULT_ACCENT_COLOR;
    return stored;
};

// ساختن رنگ تیره‌تر برای حالت hover دکمه‌ها بر اساس رنگ اصلی انتخاب‌شده
const getDarkerColor = (hex) => {
    const normalized = /^#([0-9a-f]{3})$/i.test(hex)
        ? '#' + hex.slice(1).split('').map((char) => char + char).join('')
        : hex;
    if (!/^#[0-9a-f]{6}$/i.test(normalized)) return DEFAULT_ACCENT_COLOR;
    const factor = 0.85;
    const channels = [1, 3, 5].map((start) =>
        Math.round(parseInt(normalized.slice(start, start + 2), 16) * factor)
    );
    return '#' + channels.map((value) => value.toString(16).padStart(2, '0')).join('');
};

export const ThemeProvider = ({ children }) => {
    // در دسکتاپ منو از اول باز است، در موبایل از اول بسته است
    const [isSidebarOpen, setIsSidebarOpen] = useState(() => window.innerWidth >= 768);
    const [theme, setTheme] = useState(localStorage.getItem("theme") || 'light');
    const [accentColor, setAccentColor] = useState(getInitialAccentColor);

    useEffect(() => {
        const root = window.document.documentElement;
        if (theme == 'dark') {
            root.classList.remove("light");
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
            root.classList.add("light");
        }
        localStorage.setItem("theme", theme)
    }, [theme])

    useEffect(() => {
        const root = window.document.documentElement;
        root.style.setProperty('--colorPrimary', accentColor);
        root.style.setProperty(
            '--colorPrimaryHover',
            accentColor.toLowerCase() === DEFAULT_ACCENT_COLOR ? DEFAULT_ACCENT_HOVER : getDarkerColor(accentColor)
        );
        localStorage.setItem("accentColor", accentColor);
    }, [accentColor])

    // اگر اندازه صفحه از موبایل به دسکتاپ (یا برعکس) تغییر کرد، وضعیت منو هم هماهنگ شود
    useEffect(() => {
        const desktop = window.matchMedia("(min-width: 768px)");
        const handleChange = (event) => setIsSidebarOpen(event.matches);
        desktop.addEventListener("change", handleChange);
        return () => desktop.removeEventListener("change", handleChange);
    }, [])

    const toogleTheme = () => setTheme(prevTheme => prevTheme == "light" ? "dark" : "light")
    const sidebarHandler = () => setIsSidebarOpen(prev => !prev)
    return (
        <ThemeContext.Provider value={{ theme, setTheme, toogleTheme, accentColor, setAccentColor, sidebarHandler, isSidebarOpen }}>
            {children}
        </ThemeContext.Provider>
    );
};
export { ThemeContext }
