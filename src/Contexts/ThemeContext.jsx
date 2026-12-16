import { createContext, useEffect, useState } from "react";


const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    // در دسکتاپ منو از اول باز است، در موبایل از اول بسته است
    const [isSidebarOpen, setIsSidebarOpen] = useState(() => window.innerWidth >= 768);
    const [theme, setTheme] = useState(localStorage.getItem("theme") || 'light');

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
        <ThemeContext.Provider value={{ theme, toogleTheme, sidebarHandler, isSidebarOpen }}>
            {children}
        </ThemeContext.Provider>
    );
};
export { ThemeContext }
