import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONFIG } from '../config/apologyConfig';
import { asset } from '../utils/assets';
import { sound } from '../utils/sound';
import { triggerHaptic } from '../utils/haptics';
import { triggerSealConfetti } from '../utils/confetti';
import { RotateCcw, ChevronLeft, ChevronRight, Sparkles, Heart } from 'lucide-react';

interface CelebrationGalleryProps {
  onRestart: () => void;
}

interface TabInteraction {
  clicked: boolean;
  count: number;
}

export const CelebrationGallery: React.FC<CelebrationGalleryProps> = ({ onRestart }) => {
  const tabs = CONFIG.celebrationTabs;
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [tabStates, setTabStates] = useState<Record<string, TabInteraction>>({});
  const [actionToast, setActionToast] = useState<string | null>(null);
  const [floatingEmojis, setFloatingEmojis] = useState<{ id: number; x: number; emoji: string }[]>(
    []
  );

  const currentTab = tabs[activeTabIdx];
  const currentState = tabStates[currentTab.id] || { clicked: false, count: 0 };
  const isClicked = currentState.clicked;

  const handleTabChange = (idx: number) => {
    sound.playDodge();
    triggerHaptic(12);
    setActiveTabIdx(idx);
    setActionToast(null);
  };

  const handleNext = () => {
    handleTabChange((activeTabIdx + 1) % tabs.length);
  };

  const handlePrev = () => {
    handleTabChange((activeTabIdx - 1 + tabs.length) % tabs.length);
  };

  const handleInteractiveAction = () => {
    sound.playFanfare();
    triggerHaptic([35, 45, 25]);
    triggerSealConfetti(0.5, 0.45);

    const newCount = currentState.count + 1;
    setTabStates((prev) => ({
      ...prev,
      [currentTab.id]: {
        clicked: true,
        count: newCount,
      },
    }));

    // Toast message
    if (newCount > 1 && currentTab.clickedReaction) {
      setActionToast(currentTab.clickedReaction);
    } else {
      setActionToast(currentTab.actionReaction);
    }

    // Dynamic floating emojis per tab
    let pool = ['💖', '✨', '🥰', '🌸'];
    if (currentTab.id === 'knees') {
      pool = ['🧸', '✨', '💕', '🥰', '👋', '💖'];
    } else if (currentTab.id === 'kisses') {
      pool = ['💋', '😘', '💖', '✨', '💕', '🥰'];
    } else if (currentTab.id === 'hugs') {
      pool = ['🫂', '🤗', '🧸', '💖', '✨', '🥰'];
    } else if (currentTab.id === 'treats') {
      pool = ['🍫', '😋', '🍫', '💖', '✨', '🧋'];
    } else if (currentTab.id === 'forever') {
      pool = ['🥺', '😭', '💖', '💋', '✨', '🧸', '💕'];
    }

    const newItems = Array.from({ length: 6 }, (_, i) => ({
      id: Date.now() + i + Math.random(),
      x: (Math.random() - 0.5) * 180,
      emoji: pool[Math.floor(Math.random() * pool.length)],
    }));

    setFloatingEmojis((prev) => [...prev, ...newItems]);
    setTimeout(() => {
      setFloatingEmojis((prev) => prev.filter((item) => !newItems.some((n) => n.id === item.id)));
    }, 1300);
  };

  // Toggle role reversal or state back
  const handleToggleState = () => {
    sound.playBonk();
    triggerHaptic(15);
    setTabStates((prev) => ({
      ...prev,
      [currentTab.id]: {
        ...currentState,
        clicked: !isClicked,
      },
    }));
    setActionToast(null);
  };

  // Compute active title, subtitle, and action button text
  const displayTitle = isClicked && currentTab.reverseTitle ? currentTab.reverseTitle : currentTab.title;
  const displaySubtitle =
    isClicked && currentTab.reverseSubtitle ? currentTab.reverseSubtitle : currentTab.subtitle;

  let displayButtonText = currentTab.actionButtonText;
  if (isClicked && currentTab.clickedButtonText) {
    displayButtonText = `${currentTab.clickedButtonText} (${currentState.count})`;
  } else if (isClicked && currentState.count > 0) {
    displayButtonText = `${currentTab.actionButtonText} (${currentState.count})`;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="relative z-10 w-full max-w-lg mx-auto bg-white/95 backdrop-blur-md rounded-3xl p-4 sm:p-7 border-2 border-rose-200/90 shadow-2xl text-center select-none flex flex-col items-center"
    >
      {/* Top Banner */}
      <div className="flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-black mb-3 shadow-sm">
        <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
        <span>OFFICIALLY FORGIVEN & IN LOVE! 💖</span>
        <Heart className="w-3 h-3 fill-emerald-500 text-emerald-500" />
      </div>

      {/* Tabs Navigation Bar */}
      <div className="w-full flex items-center justify-center gap-1.5 overflow-x-auto py-1 px-1 scrollbar-none mb-4">
        {tabs.map((tab, idx) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleTabChange(idx)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
              idx === activeTabIdx
                ? 'bg-rose-500 text-white shadow-md scale-105 ring-2 ring-rose-300'
                : 'bg-rose-50 text-stone-600 hover:bg-rose-100 hover:text-stone-900 border border-rose-100'
            }`}
          >
            <span>{tab.emoji}</span>
            <span>{tab.tabLabel}</span>
          </button>
        ))}
      </div>

      {/* Active Tab Scene Card */}
      <div className="relative w-full">
        {/* Floating Reaction Emojis */}
        {floatingEmojis.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 1, scale: 0.6, x: item.x, y: 0 }}
            animate={{ opacity: 0, scale: 1.5, y: -100 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute left-1/2 bottom-12 z-50 text-3xl pointer-events-none drop-shadow-md"
          >
            {item.emoji}
          </motion.div>
        ))}

        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentTab.id}-${isClicked ? 'clicked' : 'initial'}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.28 }}
            className="flex flex-col items-center"
          >
            {/* Visual Stage Box */}
            <div className="relative w-full max-w-[320px] sm:max-w-[360px] h-60 sm:h-64 rounded-3xl overflow-hidden shadow-xl border-4 border-rose-100 bg-amber-50/40 flex items-center justify-center mb-4 p-2">
              
              {/* TAB 1: Begging Scene Dual State */}
              {currentTab.id === 'knees' ? (
                !isClicked ? (
                  // Before click: Dudu on knees with folded paws begging + Bubu in front with arms crossed!
                  <div className="relative w-full h-full flex items-center justify-around px-2">
                    {/* Dudu on knees (left) */}
                    <div className="flex flex-col items-center relative">
                      <div className="bg-rose-100 text-rose-800 text-[10px] font-bold px-2 py-0.5 rounded-full mb-1 shadow-sm border border-rose-200 animate-bounce">
                        Forgive me Gori? 🥺
                      </div>
                      <img
                        src={currentTab.duduKneelGif || asset('gifs/dudu-kneel-hands.gif')}
                        alt="Dudu on knees begging"
                        className="w-28 h-28 sm:w-32 sm:h-32 object-contain"
                      />
                      <span className="text-[11px] font-black text-amber-900 mt-0.5">Dudu 🙇‍♂️</span>
                    </div>

                    {/* Speech / vs divider */}
                    <div className="text-rose-400 font-extrabold text-xs">👉👈</div>

                    {/* Bubu standing in front (right) */}
                    <div className="flex flex-col items-center relative">
                      <div className="bg-stone-100 text-stone-700 text-[10px] font-bold px-2 py-0.5 rounded-full mb-1 shadow-sm border border-stone-200">
                        Convince me! 😤
                      </div>
                      <img
                        src={currentTab.bubuFacingGif || asset('gifs/bubu-arms-crossed.gif')}
                        alt="Bubu standing in front"
                        className="w-28 h-28 sm:w-32 sm:h-32 object-contain"
                      />
                      <span className="text-[11px] font-black text-stone-700 mt-0.5">Bubu 👑</span>
                    </div>
                  </div>
                ) : (
                  // After click: Bubu happily patting Dudu's head!
                  <div className="relative w-full h-full flex flex-col items-center justify-center">
                    <img
                      src={currentTab.pattingGif || asset('gifs/dudu-bubu-pat.gif')}
                      alt="Bubu patting Dudu head"
                      className="w-full h-full object-contain p-1"
                    />
                    <div className="absolute top-2 left-3 bg-pink-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md animate-pulse">
                      Head Pats Given! 🥰
                    </div>
                  </div>
                )
              ) : currentTab.id === 'kisses' ? (
                // TAB 2: Kisses Scene Role Reversal
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  <img
                    src={isClicked && currentTab.clickedGif ? currentTab.clickedGif : currentTab.gif}
                    alt={displayTitle}
                    className="w-full h-full object-contain p-1"
                  />
                  <div className="absolute top-2 left-3 bg-rose-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md">
                    {isClicked ? 'Role Reversed: Gori kissing Omkar 💋' : 'Omkar kissing Gori 💋'}
                  </div>
                </div>
              ) : currentTab.id === 'hugs' ? (
                // TAB 3: Hugs Scene Role Reversal
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  <img
                    src={isClicked && currentTab.clickedGif ? currentTab.clickedGif : currentTab.gif}
                    alt={displayTitle}
                    className="w-full h-full object-contain p-1"
                  />
                  <div className="absolute top-2 left-3 bg-pink-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md">
                    {isClicked ? 'Gori hugging Omkar 🫂💖' : 'Omkar hugging Gori 🫂'}
                  </div>
                </div>
              ) : currentTab.id === 'treats' ? (
                // TAB 4: Treats Scene with Dairy Milk (Fruit & Nut)
                <div className="relative w-full h-full flex items-center justify-center">
                  {!isClicked ? (
                    // Before click: Show Dairy Milk Fruit & Nut Chocolate Bar waiting for Gori!
                    <div className="relative w-full h-full flex flex-col items-center justify-center p-2">
                      <div className="absolute top-2 left-3 bg-purple-700 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1">
                        <span>Cadbury Dairy Milk (Fruit & Nut)</span>
                        <span>🍫</span>
                      </div>
                      
                      <div className="flex items-center justify-center gap-2 mt-4">
                        <img
                          src={currentTab.gif}
                          alt="Bubu and Dudu asking for snacks"
                          className="w-28 h-28 sm:w-32 sm:h-32 object-contain"
                        />
                        <motion.div
                          animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
                          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                          className="flex flex-col items-center"
                        >
                          <img
                            src={currentTab.dairyMilkImage || asset('dairymilk-fruit-and-nut.png')}
                            alt="Dairy Milk Fruit and Nut"
                            className="w-32 sm:w-36 drop-shadow-xl hover:scale-105 transition-transform"
                          />
                          <span className="text-[10px] font-bold text-purple-900 mt-1 bg-purple-100 px-2 py-0.5 rounded-full border border-purple-200">
                            Fruit & Nut 🥜🍇
                          </span>
                        </motion.div>
                      </div>
                    </div>
                  ) : (
                    // After click: Give Bubu Dairy Milk! Bubu happily snacking on the chocolate!
                    <div className="relative w-full h-full flex flex-col items-center justify-center">
                      <div className="absolute top-2 left-3 bg-purple-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1 animate-pulse">
                        <span>Dairy Milk Given to Gori! 🍫😋</span>
                      </div>
                      <img
                        src={currentTab.clickedGif || asset('gifs/bubu-eating-treat.gif')}
                        alt="Bubu eating Dairy Milk treat"
                        className="w-full h-full object-contain p-2"
                      />
                      <motion.div
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: 12 }}
                        className="absolute bottom-2 right-2 bg-white/95 rounded-xl p-1 shadow-lg border border-purple-200"
                      >
                        <img
                          src={currentTab.dairyMilkImage || asset('dairymilk-fruit-and-nut.png')}
                          alt="Dairy Milk Bar"
                          className="w-16 drop-shadow-sm"
                        />
                      </motion.div>
                    </div>
                  )}
                </div>
              ) : currentTab.id === 'forever' ? (
                // TAB 5: Forever Scene (Dudu kissing Bubu on head & Bubu emotional)
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  {!isClicked ? (
                    // Before click: Sweet love forever couple
                    <div className="relative w-full h-full flex items-center justify-center">
                      <img
                        src={currentTab.gif}
                        alt="Bubu and Dudu love"
                        className="w-full h-full object-contain p-2"
                      />
                      <div className="absolute top-2 left-3 bg-rose-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md">
                        Pact of Eternal Love 🔒
                      </div>
                    </div>
                  ) : (
                    // After click: Sitting together, Dudu kissing Bubu on head & Bubu emotional!
                    <div className="relative w-full h-full flex flex-col items-center justify-center">
                      <div className="absolute top-2 left-3 bg-pink-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1 animate-pulse">
                        <span>Dudu kissing Bubu on head • Bubu emotional 🥺💕</span>
                      </div>
                      <img
                        src={currentTab.clickedGif || asset('gifs/kiss-head-bed.gif')}
                        alt="Dudu kissing Bubu on head emotional"
                        className="w-full h-full object-contain p-1"
                      />
                      {/* Emotional tears & floating tender hearts badge */}
                      <div className="absolute bottom-2 left-3 bg-white/90 backdrop-blur-sm text-rose-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-pink-200 shadow-sm flex items-center gap-1">
                        <span>Happy tears of love 🥺💖</span>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                // Fallback Tab
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src={currentTab.gif}
                    alt={displayTitle}
                    className="w-full h-full object-contain p-2"
                  />
                </div>
              )}

              {/* Top-right emoji badge */}
              <div className="absolute top-2.5 right-2.5 text-2xl drop-shadow-sm">
                {currentTab.emoji}
              </div>
            </div>

            {/* Scene Title & Subtitle */}
            <h3 className="text-lg sm:text-xl font-black text-stone-900 tracking-tight leading-snug px-2">
              {displayTitle}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 mt-1 font-medium max-w-sm px-2">
              {displaySubtitle}
            </p>

            {/* Interactive Scene Action Button */}
            <div className="flex items-center gap-2 mt-3.5">
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleInteractiveAction}
                data-testid="gallery-action-button"
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-extrabold text-xs sm:text-sm shadow-md hover:shadow-lg transition-transform cursor-pointer flex items-center gap-1.5"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>{displayButtonText}</span>
              </motion.button>

              {/* If tab supports role/state toggle, offer a cute reverse view button */}
              {(currentTab.clickedGif || currentTab.isDualKneel) && isClicked && (
                <button
                  type="button"
                  onClick={handleToggleState}
                  title="Switch view"
                  className="px-2.5 py-2.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-xs font-bold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Action Reaction Toast */}
            <AnimatePresence>
              {actionToast && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="mt-2.5 px-4 py-1.5 rounded-full bg-pink-100/95 text-rose-700 text-xs font-bold border border-pink-200 shadow-sm"
                >
                  {actionToast}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Stepper Navigation (Prev / Next) */}
      <div className="w-full flex items-center justify-between mt-5 pt-3 border-t border-rose-100">
        <button
          type="button"
          onClick={handlePrev}
          className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <span className="text-[11px] font-black text-rose-400 uppercase tracking-widest font-mono">
          {activeTabIdx + 1} / {tabs.length}
        </span>

        <button
          type="button"
          onClick={handleNext}
          className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold text-rose-600 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
        >
          <span>Next Scene</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Action Bar (Restart) */}
      <div className="w-full mt-4 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={onRestart}
          className="w-full py-2.5 px-6 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-rose-200"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{CONFIG.celebration.restartButtonLabel}</span>
        </button>
      </div>
    </motion.div>
  );
};
