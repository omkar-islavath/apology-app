import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CONFIG } from './config/apologyConfig';
import { sound } from './utils/sound';
import { triggerHaptic } from './utils/haptics';
import { triggerGrandFinaleConfetti } from './utils/confetti';
import { SmashDuduGame } from './components/SmashDuduGame';
import { CelebrationGallery } from './components/CelebrationGallery';
import { Background3D } from './components/Background3D';
import { Card3DWrapper } from './components/Card3DWrapper';
import { Heart, Sparkles, Hammer } from 'lucide-react';

export const App: React.FC = () => {
  const [isForgiven, setIsForgiven] = useState(false);
  const [showGame, setShowGame] = useState(false);
  const [dodgeCount, setDodgeCount] = useState(0);
  const [noBtnPos, setNoBtnPos] = useState<{ x: number; y: number } | null>(null);

  const noBtnRef = useRef<HTMLButtonElement | null>(null);
  const yesBtnRef = useRef<HTMLButtonElement | null>(null);

  const pleas = CONFIG.noButtonPleas;
  // Always active, endless loop through cute begging texts
  const currentPlea = pleas[dodgeCount % pleas.length];

  // Yes button grows slightly to encourage forgiveness
  const yesScale = Math.min(1.35, 1 + dodgeCount * 0.035);

  // Clamped dodge calculation with rotating & bouncy animation
  const dodgeButton = useCallback(() => {
    if (isForgiven) return;

    sound.playDodge();
    triggerHaptic(15);

    const btn = noBtnRef.current;
    const btnRect = btn ? btn.getBoundingClientRect() : null;
    const btnW = btnRect?.width ? Math.min(btnRect.width, 240) : 160;
    const btnH = btnRect?.height ? Math.min(btnRect.height, 60) : 48;

    const vpW = window.innerWidth;
    const vpH = window.innerHeight;
    const margin = 20;

    const minX = margin;
    const maxX = Math.max(minX, vpW - btnW - margin);
    const minY = margin;
    const maxY = Math.max(minY, vpH - btnH - margin);

    // Yes button obstacle avoidance
    const obstacles: { left: number; top: number; right: number; bottom: number }[] = [];
    if (yesBtnRef.current) {
      const yRect = yesBtnRef.current.getBoundingClientRect();
      obstacles.push({
        left: yRect.left - 20,
        top: yRect.top - 20,
        right: yRect.right + 20,
        bottom: yRect.bottom + 20,
      });
    }

    let bestX = minX + Math.random() * (maxX - minX);
    let bestY = minY + Math.random() * (maxY - minY);
    let found = false;

    for (let i = 0; i < 25; i++) {
      const candX = minX + Math.random() * (maxX - minX);
      const candY = minY + Math.random() * (maxY - minY);
      const candRight = candX + btnW;
      const candBottom = candY + btnH;

      const collides = obstacles.some(
        (obs) =>
          !(
            candRight < obs.left ||
            candX > obs.right ||
            candBottom < obs.top ||
            candY > obs.bottom
          )
      );

      if (!collides) {
        bestX = candX;
        bestY = candY;
        found = true;
        break;
      }
    }

    if (!found && yesBtnRef.current) {
      const yRect = yesBtnRef.current.getBoundingClientRect();
      bestX = (yRect.left + yRect.right) / 2 > vpW / 2 ? minX + 15 : maxX - 15;
      bestY = (yRect.top + yRect.bottom) / 2 > vpH / 2 ? minY + 15 : maxY - 15;
    }

    bestX = Math.max(minX, Math.min(bestX, maxX));
    bestY = Math.max(minY, Math.min(bestY, maxY));

    setNoBtnPos({ x: Math.round(bestX), y: Math.round(bestY) });
    setDodgeCount((prev) => prev + 1);
  }, [isForgiven]);

  const handleNoPointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') {
      dodgeButton();
    }
  };

  const handleNoPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dodgeButton();
  };

  // Re-check bounds on resize
  useEffect(() => {
    const handleResize = () => {
      if (noBtnPos) {
        const vpW = window.innerWidth;
        const vpH = window.innerHeight;
        const margin = 20;
        const btnW = noBtnRef.current?.getBoundingClientRect().width || 150;
        const btnH = noBtnRef.current?.getBoundingClientRect().height || 48;

        const clampedX = Math.max(margin, Math.min(noBtnPos.x, vpW - btnW - margin));
        const clampedY = Math.max(margin, Math.min(noBtnPos.y, vpH - btnH - margin));
        setNoBtnPos({ x: clampedX, y: clampedY });
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [noBtnPos]);

  // Click Yes
  const handleForgive = () => {
    if (isForgiven) return;
    setIsForgiven(true);
    setNoBtnPos(null);
    sound.playFanfare();
    triggerHaptic([40, 80, 50, 100]);
    triggerGrandFinaleConfetti();
  };

  const handleRestart = () => {
    setIsForgiven(false);
    setShowGame(false);
    setDodgeCount(0);
    setNoBtnPos(null);
  };

  // Render the dodging and rotating No button (never vanishes, keeps dodging and changing text)
  const renderNoButton = () => {
    const isFloating = noBtnPos !== null;

    const buttonEl = (
      <motion.button
        ref={noBtnRef}
        type="button"
        data-testid="no-button"
        onPointerEnter={handleNoPointerEnter}
        onPointerDown={handleNoPointerDown}
        style={
          isFloating
            ? {
                position: 'fixed',
                left: `${noBtnPos.x}px`,
                top: `${noBtnPos.y}px`,
                zIndex: 99999,
                transformOrigin: 'center center',
              }
            : {
                position: 'relative',
                transformOrigin: 'center center',
              }
        }
        animate={
          isFloating
            ? {
                scale: [1, 1.08, 1],
                rotate: [0, dodgeCount % 2 === 0 ? 10 : -10, 0],
              }
            : {
                scale: 1,
              }
        }
        transition={{
          type: 'spring',
          stiffness: 420,
          damping: 20,
        }}
        className="px-5 py-3 rounded-full font-extrabold text-xs sm:text-sm shadow-md select-none touch-none whitespace-nowrap transition-colors bg-white border-2 border-rose-300 text-rose-700 hover:bg-rose-50 cursor-pointer active:scale-95"
        aria-label={`Refusal button: ${currentPlea}`}
      >
        <span>{currentPlea}</span>
      </motion.button>
    );

    if (isFloating && typeof document !== 'undefined') {
      return createPortal(buttonEl, document.body);
    }

    return buttonEl;
  };

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#FFFDF9] bg-noise flex flex-col items-center justify-center p-4 select-none overflow-x-hidden">
      {/* 3D / 4D Immersive Parallax & Volumetric Light Background */}
      <Background3D />

      <Card3DWrapper>
        <AnimatePresence mode="wait">
        {/* VIEW 1: Initial Cute Apology Card */}
        {!isForgiven && !showGame && (
          <motion.div
            key="apology-card"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-sm sm:max-w-md bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 border-2 border-rose-200/90 shadow-2xl text-center select-none flex flex-col items-center"
          >
            {/* Cute Couple Art (Bubu & Dudu) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="relative w-44 h-44 sm:w-52 sm:h-52 mb-4 flex items-center justify-center"
            >
              <img
                src={CONFIG.bubuDuduImage}
                alt="Bubu and Dudu"
                className="w-full h-full object-contain drop-shadow-md rounded-2xl"
              />
              <motion.div
                animate={{ scale: [1, 1.25, 1], rotate: [0, 8, -8, 0] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
                className="absolute -top-1 -right-1 text-2xl drop-shadow-sm"
              >
                💖
              </motion.div>
            </motion.div>

            {/* Recipient Badge */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-black tracking-wide uppercase mb-2">
              <Sparkles className="w-3.5 h-3.5 text-rose-500" />
              <span>For {CONFIG.recipientName} 💕</span>
            </div>

            {/* Title & Subtitle */}
            <h1 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight leading-snug">
              {CONFIG.apologyTitle}
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 mt-2 font-medium max-w-xs leading-relaxed">
              {CONFIG.apologySubtitle}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
              {/* YES BUTTON */}
              <motion.button
                ref={yesBtnRef}
                type="button"
                data-testid="yes-button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleForgive}
                style={{
                  transform: `scale(${yesScale})`,
                  transformOrigin: 'center center',
                }}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-rose-300/60 hover:shadow-xl transition-all cursor-pointer flex items-center gap-2 ring-4 ring-rose-200/70"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>{CONFIG.yesButtonLabel}</span>
              </motion.button>

              {/* DODGING NO BUTTON (never vanishes, changes position on hover/tap) */}
              {renderNoButton()}
            </div>

            {/* Secondary Action: Smash Dudu Mini Game */}
            <div className="mt-6 pt-4 border-t border-rose-100 w-full flex flex-col items-center">
              <button
                type="button"
                onClick={() => {
                  sound.playBonk();
                  triggerHaptic(20);
                  setShowGame(true);
                }}
                className="flex items-center gap-2 text-xs font-extrabold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-4 py-2 rounded-full transition-colors cursor-pointer shadow-sm"
              >
                <Hammer className="w-3.5 h-3.5 text-amber-600" />
                <span>Still angry? Smash Dudu with a hammer 🔨💥</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* VIEW 2: Smash Dudu Mini Game */}
        {showGame && (
          <SmashDuduGame
            key="smash-game"
            onBackToApology={() => setShowGame(false)}
            onForgiveDirectly={() => {
              setShowGame(false);
              handleForgive();
            }}
          />
        )}

        {/* VIEW 3: Interactive Celebration Gallery */}
        {isForgiven && (
          <CelebrationGallery key="celebration-gallery" onRestart={handleRestart} />
        )}
      </AnimatePresence>
      </Card3DWrapper>
    </div>
  );
};

export default App;
