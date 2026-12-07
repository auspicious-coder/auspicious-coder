import { motion } from 'motion/react';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

const Button = ({
  children,
  variant = 'primary',
  className = '',
  onClick,
  disabled,
  type = 'button',
  ...props
}) => {
  const { prefersReducedMotion } = useDeviceCapabilities();

  const baseClasses =
    'inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-xl font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#030612] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline:
      'border border-blue-500/40 text-blue-600 dark:text-cyan-300 hover:bg-blue-500/10 dark:hover:bg-cyan-400/10',
    ghost:
      'hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200',
  };

  return (
    <motion.button
      type={type}
      whileTap={prefersReducedMotion || disabled ? undefined : { scale: 0.97 }}
      className={`${baseClasses} ${variants[variant] || variants.primary} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
