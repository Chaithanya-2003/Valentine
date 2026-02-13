import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Stars, Music, Gift, Mail } from 'lucide-react';
import clsx from 'clsx';

// Import Images
import photo1 from './components/images/photo1.jpeg';
import photo2 from './components/images/photo2.jpeg';
import photo3 from './components/images/photo3.jpeg';
import photo4 from './components/images/photo4.jpeg';
import photo5 from './components/images/photo5.jpeg';
import photo6 from './components/images/photo6.jpeg';
import photo7 from './components/images/photo7.jpeg';
import photo8 from './components/images/photo8.jpeg';
import photo9 from './components/images/photo9.jpeg';

// Types
type Stage = 'proposal' | 'surprise' | 'slideshow' | 'envelope' | 'letter';

const SLIDES = [
  { src: photo1, position: 'object-top', caption: "Every sunset brings a promise of a new dawn, just like my love for you." },
  { src: photo2, position: 'object-top', caption: "Walking through history, but my favorite story is ours." },
  { src: photo3, position: 'object-top', caption: "In your arms is the only place I want to be." },
  { src: photo4, position: 'object-top', caption: "Smiling with you makes every moment a celebration." },
  { src: photo5, position: 'object-top', caption: "Lost in the woods, but I found my path in you." },
  { src: photo6, position: 'object-top', caption: "Every glance you give me sets my heart on fire." },
  { src: photo7, position: 'object-top', caption: "Together is a beautiful place to be." },
  { src: photo8, position: 'object-top', caption: "Your laughter is my favorite melody." },
  { src: photo9, position: 'object-top', caption: "Forever isn't long enough with you." }
];

export default function App() {
  const [stage, setStage] = useState<Stage>('proposal');

  return (
    <div className="min-h-screen bg-gradient-to-br from-romantic-50 via-romantic-100 to-romantic-200 flex items-center justify-center p-4 overflow-hidden relative">
      <BackgroundElements />

      <AnimatePresence mode="wait">
        {stage === 'proposal' && (
          <Proposal key="proposal" onYes={() => setStage('surprise')} />
        )}
        {stage === 'surprise' && (
          <SurpriseLink key="surprise" onClick={() => setStage('slideshow')} />
        )}
        {stage === 'slideshow' && (
          <Slideshow key="slideshow" onComplete={() => setStage('envelope')} />
        )}
        {stage === 'envelope' && (
          <Envelope key="envelope" onOpen={() => setStage('letter')} />
        )}
        {stage === 'letter' && (
          <LoveLetter key="letter" />
        )}
      </AnimatePresence>
    </div>
  );
}

function BackgroundElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 100, x: Math.random() * window.innerWidth }}
          animate={{
            opacity: [0, 0.5, 0],
            y: -100,
            x: Math.random() * window.innerWidth
          }}
          transition={{
            duration: 10 + Math.random() * 20,
            repeat: Infinity,
            delay: Math.random() * 10
          }}
          className="absolute text-romantic-300"
        >
          <Heart size={10 + Math.random() * 20} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
}

function Proposal({ onYes }: { onYes: () => void }) {
  const [noBtnPosition, setNoBtnPosition] = useState({ top: 'auto', left: 'auto', transform: 'none' });
  const [isMoved, setIsMoved] = useState(false);

  const moveNoButton = () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    setNoBtnPosition({ top: `${y}px`, left: `${x}px`, transform: 'none' });
    setIsMoved(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.2 }}
      className="text-center z-10"
    >
      <h1 className="font-romantic text-6xl md:text-8xl text-romantic-600 mb-8 drop-shadow-sm">
        Hi Sweetheart,<br />will you be my Valentine?
      </h1>
      <div className="flex flex-col md:flex-row gap-8 justify-center items-center relative min-h-[120px] md:h-20">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onYes}
          className="bg-romantic-500 hover:bg-romantic-600 text-white font-bold py-3 px-8 rounded-full shadow-lg text-xl transition-colors cursor-pointer z-20"
        >
          Yes ❤️
        </motion.button>

        <motion.button
          style={isMoved ? { position: 'fixed', top: noBtnPosition.top, left: noBtnPosition.left } : {}}
          onHoverStart={moveNoButton}
          onClick={moveNoButton}
          className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 px-8 rounded-full shadow-lg text-xl transition-colors cursor-pointer z-10"
        >
          No 😢
        </motion.button>
      </div>
    </motion.div>
  );
}

function SurpriseLink({ onClick }: { onClick: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="text-center z-10"
    >
      <h2 className="text-3xl font-bold text-romantic-800 mb-6">Yay! I knew you'd say yes!</h2>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        className="text-romantic-600 hover:text-romantic-700 underline text-2xl font-semibold flex items-center gap-2 mx-auto cursor-pointer"
      >
        Click here for a surprise <Gift className="inline" />
      </motion.button>
    </motion.div>
  );
}

function Slideshow({ onComplete }: { onComplete: () => void }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => {
        if (prev < SLIDES.length - 1) {
          return prev + 1;
        } else {
          clearInterval(timer);
          onComplete();
          return prev;
        }
      });
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-3xl w-full bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl z-10 mx-4"
    >
      <div className="relative aspect-video bg-romantic-50 rounded-lg overflow-hidden mb-6 shadow-inner">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={SLIDES[current].src}
            alt={`Romantic moment ${current + 1}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className={clsx("w-full h-full object-cover", SLIDES[current].position)}
            onError={(e) => {
              // Fallback if image fails to load
              e.currentTarget.src = `https://placehold.co/800x600/pink/white?text=Romantic+Image+${current + 1}`;
            }}
          />
        </AnimatePresence>
      </div>

      <motion.p
        key={`text-${current}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl md:text-2xl text-center text-romantic-800 font-medium italic mb-6 min-h-[4rem] flex items-center justify-center"
      >
        "{SLIDES[current].caption}"
      </motion.p>

      <div className="flex justify-between items-center relative min-h-[48px]">
        <div className="flex gap-2 mx-auto">
          {SLIDES.map((_, idx) => (
            <div
              key={idx}
              className={clsx(
                "w-2 h-2 rounded-full transition-colors",
                idx === current ? "bg-romantic-500" : "bg-romantic-200"
              )}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Envelope({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.2 }}
      className="text-center z-10 cursor-pointer"
      onClick={onOpen}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <div className="relative">
        <div className="bg-white p-8 rounded-lg shadow-2xl relative z-10 border-4 border-romantic-200 w-64 h-48 flex items-center justify-center transform transition-transform">
          <Mail className="text-romantic-500 w-16 h-16 fill-romantic-100 animate-pulse" />
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-romantic-100 rounded-lg transform rotate-3 -z-10 border-4 border-romantic-200"></div>
      </div>
      <p className="mt-8 text-2xl font-romantic text-romantic-800 font-bold animate-bounce">
        You have a new message! 💌
      </p>
      <p className="text-romantic-600">(Click to open)</p>
    </motion.div>
  );
}

function LoveLetter() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.8 }}
      className="max-w-xl w-full bg-white/90 backdrop-blur md:p-12 p-8 rounded-lg shadow-2xl relative z-10 border-2 border-romantic-100 mx-4"
    >
      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-romantic-500 text-white p-3 rounded-full shadow-lg">
        <Stars size={32} />
      </div>

      <h2 className="font-romantic text-5xl md:text-6xl text-romantic-700 text-center mb-8 mt-4">My Dearest...</h2>

      <div className="space-y-6 text-gray-700 leading-relaxed text-lg font-serif">
        <p>
          From the moment I met you, my life has been brighter, happier, and filled with so much love.
          You are the reason I smile at my phone, the reason I dream a little bigger, and the reason
          my heart beats a little faster.
        </p>
        <p>
          I cherish every moment we share, and I can't wait to create a million more memories with you.
          Thank you for being you, and for being mine.
        </p>
        <p className="font-bold text-center text-romantic-600 text-2xl mt-8 font-romantic">
          Happy Valentine's Day! ❤️
        </p>
      </div>
    </motion.div>
  );
}
