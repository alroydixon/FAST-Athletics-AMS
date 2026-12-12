"use client";
import React, { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("fast-ams-theme") : null;
    const light = saved === "light";
    setIsLight(light);
    document.documentElement.classList.toggle("light-mode", light);
  }, []);

  function toggleTheme() {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle("light-mode", next);
    localStorage.setItem("fast-ams-theme", next ? "light" : "dark");
  }

  return React.createElement("button", {
    type: "button",
    onClick: toggleTheme,
    title: isLight ? "Switch to Dark Mode" : "Switch to Daylight Mode",
    "aria-label": isLight ? "Switch to Dark Mode" : "Switch to Daylight Mode",
    className: "theme-toggle-btn inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-slate-700 bg-slate-800/90 hover:bg-slate-700 text-slate-200 text-[11px] font-semibold transition"
  },
    isLight
      ? React.createElement(Moon, { className: "w-3.5 h-3.5 text-indigo-400" })
      : React.createElement(Sun, { className: "w-3.5 h-3.5 text-amber-400" }),
    React.createElement("span", { className: "hidden sm:inline" }, isLight ? "Dark" : "Light")
  );
}
