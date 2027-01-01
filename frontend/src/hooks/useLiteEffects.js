import { useContext } from 'react';
import EffectsContext from '../context/effectsContext';
export function useLiteEffects() {
  return useContext(EffectsContext);
}
export function getNetworkConnection() {
  return navigator.connection ?? navigator.mozConnection ?? navigator.webkitConnection;
}

export function readCapabilities() {
  if (typeof window === 'undefined')
    return { reduced: false, constrained: false };
  const connection = getNetworkConnection();
  return {
    reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    constrained:
      connection?.saveData === true ||
      ['slow-2g', '2g', '3g'].includes(connection?.effectiveType) ||
      (typeof navigator.deviceMemory === 'number' &&
        navigator.deviceMemory <= 4) ||
      (typeof navigator.hardwareConcurrency === 'number' &&
        navigator.hardwareConcurrency <= 4),
  };
}
