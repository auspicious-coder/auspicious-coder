import { useEffect, useState } from 'react';

/**
 * Detects user motion preference, coarse touch input, and low-power device signals
 * so heavy cursor spotlights, 3D tilts, and continuous particle effects can simplify cleanly.
 */
export const useDeviceCapabilities = () => {
  const [capabilities, setCapabilities] = useState(() => {
    if (typeof window === 'undefined') {
      return { prefersReducedMotion: false, isTouchDevice: false, isLowPower: false };
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    const cores = navigator.hardwareConcurrency || 8;
    const saveData = Boolean(navigator.connection && navigator.connection.saveData);
    return {
      prefersReducedMotion,
      isTouchDevice,
      isLowPower: prefersReducedMotion || saveData || cores <= 2,
    };
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const touchQuery = window.matchMedia('(hover: none) and (pointer: coarse)');

    const update = () => {
      const cores = navigator.hardwareConcurrency || 8;
      const saveData = Boolean(navigator.connection && navigator.connection.saveData);
      setCapabilities({
        prefersReducedMotion: motionQuery.matches,
        isTouchDevice: touchQuery.matches,
        isLowPower: motionQuery.matches || saveData || cores <= 2,
      });
    };

    motionQuery.addEventListener('change', update);
    touchQuery.addEventListener('change', update);
    return () => {
      motionQuery.removeEventListener('change', update);
      touchQuery.removeEventListener('change', update);
    };
  }, []);

  return capabilities;
};

export default useDeviceCapabilities;
