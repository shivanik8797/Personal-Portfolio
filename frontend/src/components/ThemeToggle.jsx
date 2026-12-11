import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return <button

    className="icon-button"

    onClick={toggle}

    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}

  >
    {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
  </button>;
}
