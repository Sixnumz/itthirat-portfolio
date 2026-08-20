"use client";

import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";
import { useToast } from "./ToastProvider";

type Theme = "dark" | "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const { showToast } = useToast();

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("itthirat-theme") as Theme | null;
    if (savedTheme === "light") {
      setTheme("light");
      document.documentElement.dataset.theme = "light";
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("itthirat-theme", nextTheme);
    showToast(`เปลี่ยนเป็น ${nextTheme === "light" ? "Light" : "Dark"} mode แล้ว`, "info");
  };

  useEffect(() => {
    window.addEventListener("toggle-theme", toggleTheme);
    return () => window.removeEventListener("toggle-theme", toggleTheme);
  });

  const isLight = theme === "light";
  return <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={isLight ? "เปลี่ยนเป็นธีมมืด" : "เปลี่ยนเป็นธีมสว่าง"} title={isLight ? "Dark mode" : "Light mode"}><span className={isLight ? "is-light" : ""}>{isLight ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}</span><b>{isLight ? "LIGHT" : "DARK"}</b></button>;
}
