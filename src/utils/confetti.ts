import confetti from 'canvas-confetti';

// Mini sparkle puff for the envelope seal crack
export function triggerSealConfetti(x = 0.5, y = 0.5) {
  confetti({
    particleCount: 28,
    spread: 60,
    startVelocity: 18,
    origin: { x, y },
    colors: ['#FF7B72', '#FED7C3', '#FFEAE4', '#FFD166'],
    ticks: 120,
    disableForReducedMotion: true,
    shapes: ['circle'],
    scalar: 0.8,
  });
}

// Scratch card revealed celebration
export function triggerScratchConfetti(x = 0.5, y = 0.5) {
  confetti({
    particleCount: 40,
    spread: 70,
    startVelocity: 22,
    origin: { x, y },
    colors: ['#FF7B72', '#F472B6', '#FBBF24', '#34D399'],
    ticks: 160,
    disableForReducedMotion: true,
  });
}

// Multi-stage grand finale for the Yes button
export function triggerGrandFinaleConfetti() {
  // Check reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  // 1. Center initial burst
  confetti({
    particleCount: 80,
    spread: 100,
    startVelocity: 35,
    origin: { x: 0.5, y: 0.6 },
    colors: ['#FF7B72', '#E05D55', '#F472B6', '#FDE047', '#FFFDF9'],
  });

  // 2. Left side cannon after 400ms
  setTimeout(() => {
    confetti({
      particleCount: 65,
      angle: 60,
      spread: 65,
      startVelocity: 45,
      origin: { x: 0.05, y: 0.75 },
      colors: ['#FF7B72', '#FB7185', '#FBBF24', '#A78BFA'],
    });
  }, 400);

  // 3. Right side cannon after 800ms
  setTimeout(() => {
    confetti({
      particleCount: 65,
      angle: 120,
      spread: 65,
      startVelocity: 45,
      origin: { x: 0.95, y: 0.75 },
      colors: ['#FF7B72', '#FB7185', '#FBBF24', '#38BDF8'],
    });
  }, 800);

  // 4. Staggered heart-colored shower over 1.5s to 2.5s
  const end = Date.now() + 1800;
  const interval: ReturnType<typeof setInterval> = setInterval(() => {
    if (Date.now() > end) {
      clearInterval(interval);
      return;
    }
    confetti({
      particleCount: 15,
      startVelocity: 25,
      spread: 120,
      ticks: 180,
      origin: { x: Math.random() * 0.6 + 0.2, y: Math.random() * 0.3 + 0.2 },
      colors: ['#FF7B72', '#FDA4AF', '#F43F5E', '#FFF1F2'],
      scalar: 1.1,
    });
  }, 250);
}
