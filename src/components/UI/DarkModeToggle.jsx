import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/themeStore';

const DarkModeToggle = ({ className = '' }) => {
  const { isDarkMode, toggleDarkMode } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      role="switch"
      aria-checked={isDarkMode}
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`group inline-flex items-center justify-center min-h-[44px] min-w-[56px] px-1 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${className}`}
    >
      <span className="relative flex items-center w-14 h-8 p-1 rounded-full border border-slate-300/90 dark:border-white/15 bg-slate-200/80 dark:bg-white/10 backdrop-blur-md transition-colors duration-300 group-hover:border-blue-500/50 dark:group-hover:border-cyan-400/50">
        <span className="sr-only">
          {isDarkMode ? 'Dark mode enabled' : 'Light mode enabled'}
        </span>
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 450, damping: 30 }}
          className={`flex items-center justify-center w-6 h-6 rounded-full shadow-md ${
            isDarkMode
              ? 'translate-x-6 bg-gradient-to-br from-blue-500 to-violet-600 text-white'
              : 'translate-x-0 bg-white text-amber-500'
          }`}
        >
          {isDarkMode ? (
            <Moon className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Sun className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </motion.span>
      </span>
    </button>
  );
};

export default DarkModeToggle;
