import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

export function useReducedMotion() {
  const [azalt, setAzalt] = useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setAzalt).catch(() => {});
    const abone = AccessibilityInfo.addEventListener('reduceMotionChanged', setAzalt);
    return () => abone.remove();
  }, []);

  return azalt;
}