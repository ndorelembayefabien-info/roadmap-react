'use client';

import { useTheme } from '../context/ThemeContext';
import './ThemeToggle.css';

export function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button 
            className={`theme-toggle ${theme}`}
            onClick={toggleTheme}
        >
            <i className={`fas ${theme === 'clair' ? 'fa-moon' : 'fa-sun'}`}></i>
            <span>{theme === 'clair' ? ' Mode sombre' : ' Mode clair'}</span>
        </button>
    );
}
