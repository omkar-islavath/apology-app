import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CONFIG } from '../config/apologyConfig';
import { sound } from '../utils/sound';
import { triggerHaptic } from '../utils/haptics';
import { triggerSealConfetti } from '../utils/confetti';
import { ArrowLeft, Sparkles, Heart } from 'lucide-react';

interface SmashDuduGameProps {
  onBackToApology: () => void;
  onForgiveDirectly: () => void;
}

interface FloatingText {
  id: number;
  text: string;
  x: number;
  y: number;
}

export const SmashDuduGame: React.FC<SmashDuduGameProps> = ({
  onBackToApology,
  onForgiveDirectly,
}) => {
  const [smashCount, setSmashCount] = useState(0);
  const [isBonking, setIsBonking] = useState(false);
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([]);
  const maxSmashes = CONFIG.game.maxSmashes;
  const isFinished = smashCount >= maxSmashes;

  const currentQuote =
    smashCount > 0
      ? CONFIG.game.quotes[Math.min(smashCount - 1, CONFIG.game.quotes.length - 1)]
      : 'Please be gentle... 🥺👉👈';

  const handleSmash = () => {
    if (isFinished) return;

    sound.playBonk();
    triggerHaptic([35, 20]);
    setIsBonking(true);
    setTimeout(() => setIsBonking(false), 200);

    const newCount = smashCount + 1;
    setSmashCount(newCount);

    // Floating bonk text
    const words = ['BONK! 💥', 'POW! 💫', 'OUCH! 🥺', 'SQUEAK! 🧸', 'SMASH! 🔨'];
    const word = words[Math.floor(Math.random() * words.length)];
    const id = Date.now() + Math.random();
    const x = (Math.random() - 0.5) * 120;
    const y = -40 - Math.random() * 30;

    setFloatingTexts((prev) => [...prev.slice(-4), { id, text: word, x, y }]);
    setTimeout(() => {
      setFloatingTexts((prev) => prev.filter((item) => item.id !== id));
    }, 700);

    if (newCount >= maxSmashes) {
      triggerSealConfetti(0.5, 0.4);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-lg mx-auto bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 border-2 border-rose-200/90 shadow-2xl text-center select-none"
    >
      {/* Top Navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={onBackToApology}
          className="flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 px-3 py-1.5 rounded-full border border-rose-200 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>
        <span className="text-xs font-extrabold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
          Anger Venting Station 🔨
        </span>
      </div>

      {/* Title */}
      <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
        {CONFIG.game.title}
      </h2>
      <p className="text-xs sm:text-sm text-stone-500 mt-1 max-w-sm mx-auto">
        {isFinished ? CONFIG.game.completeMessage : CONFIG.game.subtitle}
      </p>

      {/* Progress Bar */}
      <div className="mt-4 mb-6">
        <div className="flex justify-between text-xs font-bold text-stone-500 mb-1.5">
          <span>Anger Release:</span>
          <span className="text-rose-600 font-extrabold">
            {smashCount} / {maxSmashes} Smashes {isFinished && '🎉'}
          </span>
        </div>
        <div className="w-full h-3.5 bg-stone-100 rounded-full overflow-hidden border border-stone-200 p-0.5">
          <motion.div
            className="h-full bg-gradient-to-r from-amber-400 via-rose-400 to-rose-500 rounded-full"
            style={{ width: `${Math.min(100, (smashCount / maxSmashes) * 100)}%` }}
            layout
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          />
        </div>
      </div>

      {/* Interactive Smash Area with Dudu */}
      <div className="relative my-6 py-4 flex flex-col items-center justify-center min-h-[220px]">
        {/* Floating Cartoon Bonk Words */}
        {floatingTexts.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 1, scale: 0.6, x: item.x, y: 0 }}
            animate={{ opacity: 0, scale: 1.3, y: item.y }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="absolute z-40 text-rose-600 font-black text-lg sm:text-xl drop-shadow-md pointer-events-none"
          >
            {item.text}
          </motion.div>
        ))}

        {/* Dudu Bear Target */}
        <motion.div
          role="button"
          tabIndex={0}
          aria-label="Tap to smash Dudu bear"
          onClick={handleSmash}
          whileHover={!isFinished ? { scale: 1.05 } : {}}
          whileTap={!isFinished ? { scale: 0.88 } : {}}
          animate={
            isBonking
              ? {
                  scale: [1, 0.78, 1.12, 1],
                  rotate: [-6, 6, -4, 0],
                }
              : isFinished
              ? {
                  y: [0, -6, 0],
                }
              : {
                  y: [0, -3, 0],
                }
          }
          transition={
            isBonking
              ? { duration: 0.22 }
              : { duration: 2, repeat: Infinity, ease: 'easeInOut' }
          }
          className={`relative cursor-pointer select-none p-4 rounded-3xl ${
            !isFinished
              ? 'hover:bg-rose-50/50 active:bg-rose-100/50'
              : 'bg-emerald-50/40 border border-emerald-200'
          }`}
        >
          {/* Animated SVG Dudu Bear */}
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 mx-auto flex items-center justify-center">
            <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-lg">
              {/* Bear Ears */}
              <circle cx="42" cy="46" r="22" fill="#B07D5A" />
              <circle cx="42" cy="46" r="14" fill="#8C5C3D" />
              <circle cx="118" cy="46" r="22" fill="#B07D5A" />
              <circle cx="118" cy="46" r="14" fill="#8C5C3D" />

              {/* Head */}
              <ellipse cx="80" cy="90" rx="55" ry="50" fill="#C6926D" />

              {/* Rosy Cheeks */}
              <ellipse cx="45" cy="100" rx="9" ry="6" fill="#F87171" opacity="0.65" />
              <ellipse cx="115" cy="100" rx="9" ry="6" fill="#F87171" opacity="0.65" />

              {/* Snout */}
              <ellipse cx="80" cy="98" rx="20" ry="16" fill="#E8C9B0" />
              <ellipse cx="80" cy="92" rx="6" ry="4" fill="#4A2F1E" />

              {/* Eyes & Mouth State */}
              {!isFinished ? (
                isBonking ? (
                  <>
                    {/* Bonked (>_<) Eyes */}
                    <path
                      d="M 52 82 L 64 88 M 52 88 L 64 82"
                      stroke="#4A2F1E"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 96 82 L 108 88 M 96 88 L 108 82"
                      stroke="#4A2F1E"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    {/* Wobbly mouth */}
                    <path
                      d="M 72 104 Q 80 98 88 104"
                      stroke="#4A2F1E"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </>
                ) : (
                  <>
                    {/* Nervous / Apologetic Eyes */}
                    <ellipse cx="58" cy="85" rx="5.5" ry="7" fill="#3D2516" />
                    <ellipse cx="102" cy="85" rx="5.5" ry="7" fill="#3D2516" />
                    <circle cx="56" cy="82" r="2" fill="#FFFFFF" />
                    <circle cx="100" cy="82" r="2" fill="#FFFFFF" />
                    {/* Sad little mouth */}
                    <path
                      d="M 73 103 Q 80 99 87 103"
                      stroke="#4A2F1E"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    {/* Tear drop */}
                    <path
                      d="M 40 90 Q 40 98 44 98 Q 48 98 44 90 Z"
                      fill="#60A5FA"
                      opacity="0.9"
                    />
                  </>
                )
              ) : (
                <>
                  {/* Happy Recovered Eyes with Bandage */}
                  <path
                    d="M 54 86 Q 60 80 66 86"
                    stroke="#4A2F1E"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M 94 86 Q 100 80 106 86"
                    stroke="#4A2F1E"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {/* Happy smile */}
                  <path
                    d="M 73 102 Q 80 109 87 102"
                    stroke="#4A2F1E"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {/* Cute Bandage on Forehead */}
                  <rect
                    x="64"
                    y="52"
                    width="32"
                    height="12"
                    rx="3"
                    fill="#FDE68A"
                    stroke="#D97706"
                    strokeWidth="1.5"
                    transform="rotate(-8 80 58)"
                  />
                  <line
                    x1="80"
                    y1="54"
                    x2="80"
                    y2="62"
                    stroke="#D97706"
                    strokeWidth="1.5"
                  />
                </>
              )}
            </svg>

            {/* Squeaky Toy Hammer Cursor / Hint Overlay */}
            {!isFinished && (
              <motion.div
                className="absolute -top-3 -right-2 text-3xl sm:text-4xl pointer-events-none drop-shadow-md"
                animate={
                  isBonking
                    ? { rotate: [0, -35, 10, 0], scale: [1, 1.25, 0.9, 1] }
                    : { rotate: [-10, 10, -10] }
                }
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                🔨
              </motion.div>
            )}
          </div>

          {/* Dudu's Speech Bubble */}
          <motion.div
            key={currentQuote}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-3 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-stone-700 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shadow-sm"
          >
            <span>{currentQuote}</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <div className="mt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
        {!isFinished ? (
          <button
            type="button"
            onClick={handleSmash}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-extrabold text-sm shadow-md hover:shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>🔨 Tap to Bonk Dudu ({maxSmashes - smashCount} left)</span>
          </button>
        ) : (
          <motion.button
            type="button"
            initial={{ scale: 0.9 }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            onClick={onForgiveDirectly}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-extrabold text-base shadow-lg hover:shadow-rose-400/50 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Heart className="w-5 h-5 fill-white" />
            <span>{CONFIG.game.backButtonLabel}</span>
            <Sparkles className="w-4 h-4" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};
