import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
} from 'motion/react';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

/**
 * Top hairline scroll progress bar across the viewport.
 */
export const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 pointer-events-none"
      style={{ scaleX }}
    />
  );
};

/**
 * Scroll-triggered entrance animation using transform & opacity only.
 */
export const Reveal = ({
  children,
  className = '',
  delay = 0,
  duration = 0.65,
  y = 24,
  once = true,
}) => {
  const { prefersReducedMotion } = useDeviceCapabilities();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.14 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Staggered reveal container + item pair.
 */
export const StaggerContainer = ({
  children,
  className = '',
  staggerDelay = 0.08,
  delayChildren = 0.05,
}) => {
  const { prefersReducedMotion } = useDeviceCapabilities();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({ children, className = '', y = 20 }) => {
  const { prefersReducedMotion } = useDeviceCapabilities();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Masked word-by-word text reveal for cinematic headlines.
 */
export const TextReveal = ({
  text,
  className = '',
  wordClassName = '',
  delay = 0,
  wordDelay = 0.05,
}) => {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const words = text.split(' ');

  if (prefersReducedMotion) {
    return <span className={`${className} ${wordClassName}`}>{text}</span>;
  }

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <span className="inline-block overflow-hidden align-bottom">
            <motion.span
              className={`inline-block ${wordClassName}`}
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{
                duration: 0.6,
                delay: delay + idx * wordDelay,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
};

/**
 * High-energy kinetic character-by-character masked slide & 3D flip reveal.
 * Emits real space nodes between words and applies charClassName to leaf spans
 * for Safari/WebKit gradient-clip compatibility.
 */
export const SplitCharSlideReveal = ({
  text,
  className = '',
  charClassName = '',
  delay = 0,
  charDelay = 0.028,
}) => {
  const { prefersReducedMotion, isTouchDevice } = useDeviceCapabilities();
  const words = text.split(' ');

  if (prefersReducedMotion) {
    return <span className={`${className} ${charClassName}`}>{text}</span>;
  }

  let runningIndex = 0;

  return (
    <span className={className}>
      {words.map((word, wIdx) => {
        const chars = word.split('');
        return (
          <span key={`${word}-${wIdx}`}>
            <span
              className="inline-block overflow-hidden py-0.5 whitespace-nowrap align-bottom"
              style={isTouchDevice ? undefined : { perspective: 900 }}
            >
              {chars.map((char, cIdx) => {
                const idx = runningIndex++;
                const initial = isTouchDevice
                  ? { y: '105%', opacity: 0 }
                  : { y: '115%', rotateX: -65, skewY: 5, scale: 0.88, opacity: 0 };

                return (
                  <motion.span
                    key={`${char}-${cIdx}`}
                    className={`inline-block origin-bottom ${charClassName}`}
                    initial={initial}
                    animate={{ y: 0, rotateX: 0, skewY: 0, scale: 1, opacity: 1 }}
                    whileHover={
                      isTouchDevice
                        ? undefined
                        : {
                            y: -5,
                            scale: 1.1,
                            transition: { type: 'spring', stiffness: 450, damping: 14 },
                          }
                    }
                    transition={{
                      duration: isTouchDevice ? 0.52 : 0.62,
                      delay: delay + idx * charDelay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {char}
                  </motion.span>
                );
              })}
            </span>
            {wIdx < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </span>
  );
};

const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#_+';

/**
 * Rapid cyber-decode text reveal that resolves random glyphs into the target copy.
 */
export const ScrambleText = ({ text, className = '', duration = 700, delay = 80 }) => {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    let rafId;
    let timeoutId;

    timeoutId = setTimeout(() => {
      const start = performance.now();
      const length = text.length;

      const frame = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const resolvedCount = Math.floor(progress * length);

        let next = '';
        for (let i = 0; i < length; i++) {
          const ch = text[i];
          if (ch === ' ' || ch === '-') {
            next += ch;
          } else if (i < resolvedCount) {
            next += ch;
          } else {
            const glyphIdx = Math.floor((i * 7 + (now / 35)) % SCRAMBLE_GLYPHS.length);
            next += SCRAMBLE_GLYPHS[glyphIdx];
          }
        }
        setOutput(next);

        if (progress < 1) {
          rafId = requestAnimationFrame(frame);
        } else {
          setOutput(text);
        }
      };

      rafId = requestAnimationFrame(frame);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [text, duration, delay, prefersReducedMotion]);

  return <span className={className}>{prefersReducedMotion ? text : output}</span>;
};

/**
 * Magnetic CTA button/link wrapper with spring physics & tap feedback.
 */
export const MagneticButton = ({
  children,
  className = '',
  href,
  onClick,
  type = 'button',
  disabled = false,
  strength = 0.28,
  ...props
}) => {
  const { prefersReducedMotion, isTouchDevice } = useDeviceCapabilities();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || isTouchDevice || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={prefersReducedMotion || isTouchDevice ? undefined : { x: springX, y: springY }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
        className={className}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReducedMotion || isTouchDevice ? undefined : { x: springX, y: springY }}
      whileTap={prefersReducedMotion || disabled ? undefined : { scale: 0.97 }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
};

/**
 * Interactive card wrapper providing subtle 3D tilt and a cursor-following spotlight.
 * Automatically disables pointer tilt & spotlight on touch devices.
 */
export const TiltSpotlightCard = ({
  children,
  className = '',
  spotlightColor = 'rgba(56, 189, 248, 0.14)',
  maxTilt = 6,
  ...props
}) => {
  const { prefersReducedMotion, isTouchDevice } = useDeviceCapabilities();
  const cardRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const interactiveDesktop = !prefersReducedMotion && !isTouchDevice;

  const handleMouseMove = (e) => {
    if (!interactiveDesktop || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const ry = ((px - 50) / 50) * maxTilt;
    const rx = -((py - 50) / 50) * maxTilt;
    setSpotlight({ x: px, y: py, active: true });
    setTilt({ rx, ry });
  };

  const handleMouseLeave = () => {
    if (!interactiveDesktop) return;
    setSpotlight((prev) => ({ ...prev, active: false }));
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        interactiveDesktop
          ? {
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: spotlight.active
                ? 'transform 120ms ease-out'
                : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
            }
          : undefined
      }
      className={`relative ${className}`}
      {...props}
    >
      {interactiveDesktop && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, ${spotlightColor}, transparent 70%)`,
          }}
        />
      )}
      {children}
    </div>
  );
};

/**
 * Animated number counter triggered when scrolled into view.
 */
export const CountUp = ({ target, suffix = '', prefix = '', duration = 1200 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const { prefersReducedMotion } = useDeviceCapabilities();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return undefined;

    let rafId;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, duration, prefersReducedMotion]);

  const shownValue = prefersReducedMotion ? target : display;

  return (
    <span ref={ref}>
      {prefix}
      {shownValue}
      {suffix}
    </span>
  );
};
