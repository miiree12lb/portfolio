import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import './css/ThemeToggle.css';
import { useT } from './i18n.js';

const ThemeToggle = ({theme, toggleTheme}) => {
  const t = useT();
  return (
    <label className="theme-switch" htmlFor="theme-toggle">
      <input
        type="checkbox"
        id="theme-toggle"
        aria-label={t("Dark mode", "Mode fosc")}
        checked={theme === "dark"}
        onChange={toggleTheme}
      />
      <div className="slider">
        <Moon className="icon moon-icon" size={16} aria-hidden="true" />
        <Sun className="icon sun-icon" size={16} aria-hidden="true" />
        <div className="thumb"></div>
      </div>
    </label>
  );
};

export default ThemeToggle;