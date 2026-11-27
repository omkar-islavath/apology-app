// Safe haptic feedback utility
export function triggerHaptic(pattern: number | number[] = 15) {
  try {
    if (typeof window !== 'undefined' && 'vibrate' in navigator && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Vibration not supported or restricted by user agent/permissions
  }
}
