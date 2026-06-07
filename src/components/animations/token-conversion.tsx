
"use client";

import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ShieldCheck, Lock, RefreshCw } from 'lucide-react';
import React, { useState, useEffect, useRef } from 'react';

const sceneVariants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

function GoldBarIcon({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            viewBox="0 0 256 256"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient id="imperiumGoldGradient" x1="0" x2="1">
                    <stop offset="0" stopColor="hsl(var(--accent))"/>
                    <stop offset="1" stopColor="hsl(var(--primary))"/>
                </linearGradient>
                <filter id="imperiumGoldShadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="6" dy="10" stdDeviation="6" floodColor="#000" floodOpacity="0.25"/>
                </filter>
            </defs>
            <g transform="translate(128,128) rotate(-22)">
                <rect 
                    x="-92" 
                    y="-46" 
                    rx="18" 
                    ry="18" 
                    width="184" 
                    height="92" 
                    fill="url(#imperiumGoldGradient)" 
                    filter="url(#imperiumGoldShadow)"
                />
            </g>
        </svg>
    );
}

function XautIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 611.9 532.43" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="xautGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--primary))" />
          <stop offset="100%" stopColor="hsl(var(--accent))" />
        </linearGradient>
      </defs>
        <path fillRule="evenodd" d="M112.11,2.71.49,237.12a4.36,4.36,0,0,0,.9,5.23L302.7,531.22a4.72,4.72,0,0,0,6.32,0L610.51,242.35a4.41,4.41,0,0,0,.9-5.23L499.79,2.71a4.12,4.12,0,0,0-4-2.71H116.07a4.49,4.49,0,0,0-4,2.71Z" fill="none" stroke="url(#xautGradient)" strokeWidth="15"/>
        <path fillRule="evenodd" d="M344.72,261.1h0c-2.16.18-13.34.9-38.23.9-19.83,0-33.9-.54-38.95-.9h0c-76.63-3.42-133.79-16.77-133.79-32.64s57.16-29.39,133.79-32.81v52.11c5,.36,19.3,1.26,39.13,1.26,23.8,0,35.7-1.08,37.87-1.26V195.65c76.45,3.42,133.61,16.77,133.61,32.63s-57,29.4-133.43,32.82Zm0-70.68V143.71H451.47V72.49H160.8v71.22H267.54v46.71c-86.73,4-152,21.09-152,41.83s65.27,37.69,152,41.83V423.57h77.18V274.08c86.55-4,151.65-21.1,151.65-41.65s-65.1-38.05-151.65-42h0Z" fill="currentColor"/>
    </svg>
  )
}

function Scene1({ startAnimation }: { startAnimation: boolean }) {
  const xautVariants = {
    initial: { x: -112, opacity: 1 },
    animate: { x: 112, opacity: 1 },
  };

  const ixautVariants = {
    initial: { x: 112, opacity: 1 },
    animate: { x: -112, opacity: 1 },
  };

  return (
    <motion.div
      variants={sceneVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="absolute inset-0 flex items-center justify-center"
    >
      <div className="relative w-full max-w-sm h-24 flex items-center justify-center">
        <motion.div
            className="flex flex-col items-center gap-2 text-center absolute"
            variants={xautVariants}
            initial="initial"
            animate={startAnimation ? 'animate' : 'initial'}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
        >
            <div
                className="w-24 h-24 rounded-full bg-amber-300/10 border-2 border-amber-300 flex items-center justify-center shadow-[0_0_25px] shadow-amber-300/25 p-3"
            >
                <XautIcon className="w-full h-full text-amber-300" />
            </div>
            <p className="font-bold text-sm text-amber-300 tracking-wider">XAUT</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1, rotate: startAnimation ? 180 : 0 }}
          transition={{ delay: 0.5, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="absolute"
        >
            <RefreshCw className="w-10 h-10 text-muted-foreground" />
        </motion.div>

        <motion.div
            className="flex flex-col items-center gap-2 text-center absolute"
            variants={ixautVariants}
            initial="initial"
            animate={startAnimation ? 'animate' : 'initial'}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
        >
            <motion.div
                layoutId="ixaut-token"
                className="w-24 h-24"
            >
                <div className="rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center shadow-[0_0_25px] shadow-primary/35 w-full h-full p-4">
                    <GoldBarIcon className="w-full h-full" />
                </div>
            </motion.div>
            <p className="font-bold text-sm text-primary tracking-wider">XAU yield</p>
        </motion.div>
      </div>
    </motion.div>
  );
}


function Scene2() {
  const vaultVariants = {
    initial: { opacity: 0, y: 50, scale: 0.9 },
    animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 } },
  };
  
  const ixautVariants = {
    initial: { y: 0, scale: 1, opacity: 1 },
    animate: {
      y: 80,
      scale: 0.4,
      opacity: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 }
    }
  }

  const sealVariants = {
      initial: { pathLength: 0 },
      animate: { pathLength: 1, transition: { duration: 1, ease: "easeInOut", delay: 1.5 } },
  }
  
  const lockVariants = {
    initial: { opacity: 0, scale: 0.5 },
    animate: { opacity: 1, scale: 1, transition: { delay: 2.0, duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  }

  const textVariants = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0, transition: { delay: 2.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <motion.div
      variants={sceneVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col items-center justify-center w-full h-full gap-4 absolute inset-0"
    >
       <motion.div
        layoutId="xau-yield-token" 
        className="w-20 h-20 md:w-24 md:h-24 z-10" 
        variants={ixautVariants}
        initial="initial"
        animate="animate"
       >
          <div className="rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center shadow-[0_0_25px] shadow-primary/35 w-full h-full p-4">
            <GoldBarIcon className="w-full h-full" />
          </div>
       </motion.div>

      <motion.div
        variants={vaultVariants}
        initial="initial"
        animate="animate"
        className="relative w-48 h-48 md:w-56 md:h-56"
      >
        <svg viewBox="0 0 200 200" className="w-full h-full">
            <motion.circle
                cx="100" cy="100" r="90" stroke="hsl(var(--border))" strokeWidth="1" fill="none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5, transition: { delay: 0.8, duration: 1 } }}
            />
            <motion.circle
                cx="100" cy="100" r="80" stroke="hsl(var(--border))" strokeWidth="1" fill="none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3, transition: { delay: 1, duration: 1 } }}
            />
            <circle cx="100" cy="100" r="70" fill="hsl(var(--secondary))" stroke="hsl(var(--border))" strokeWidth="2" />
            <circle cx="100" cy="100" r="30" fill="hsl(var(--background))" />

            <motion.path
                d="M 100, 30 A 70,70 0 1,1 100, 170 A 70,70 0 1,1 100, 30"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="3"
                variants={sealVariants}
                initial="initial"
                animate="animate"
            />
             <foreignObject x="84" y="84" width="32" height="32">
                <motion.div variants={lockVariants} initial="initial" animate="animate" className="w-full h-full flex items-center justify-center">
                    <Lock className="w-8 h-8 text-primary" />
                </motion.div>
            </foreignObject>
        </svg>
      </motion.div>
      <motion.p
        variants={textVariants}
        initial="initial" animate="animate"
        className="font-bold text-sm text-primary"
      >
          Deposit completed
      </motion.p>
    </motion.div>
  );
}

function Scene3() {
    const yieldVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i: number) => ({
          opacity: [0, 1, 0],
          y: [0, -90],
          x: `${(Math.random() - 0.5) * 80}px`,
          transition: {
            duration: 2.5 + Math.random() * 2,
            ease: "easeOut",
            repeat: Infinity,
            repeatDelay: 2,
            delay: i * 0.35,
          },
        }),
      };
    
  return (
    <motion.div
      variants={sceneVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col items-center justify-center w-full h-full absolute inset-0"
    >
      <div className="relative flex flex-col items-center">
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } }}
            className="relative"
        >
          <div className="w-56 h-40 rounded-xl bg-black/50 border border-border/70 flex flex-col items-center justify-center p-4 text-center shadow-2xl shadow-black/40">
            <ShieldCheck className="w-12 h-12 text-primary/80 mb-2" />
            <p className="font-headline text-lg text-primary">Vault</p>
            <p className="text-sm text-muted-foreground">Generating Yield</p>
            <motion.div
              animate={{ scale: [1, 1.03, 1], opacity: [0.1, 0.25, 0.1] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
              className="absolute w-full h-full bg-primary/20 rounded-xl pointer-events-none -z-10"
            />
          </div>
        </motion.div>

        <div className="absolute -top-16 w-full flex justify-center">
          {[...Array(7)].map((_, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={yieldVariants}
              initial="hidden"
              animate="visible"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-accent" style={{ filter: `blur(1.5px)`}}><path d="M12.4 2.7a2.4 2.4 0 0 0-2.8 0L3.6 8.3a2.4 2.4 0 0 0-1.4 2.1v5.2c0 .8.5 1.6 1.4 2.1l6 5.6a2.4 2.4 0 0 0 2.8 0l6-5.6a2.4 2.4 0 0 0 1.4-2.1V10.4c0-.8-.5-1.6-1.4-2.1L12.4 2.7z"/></svg>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}


export function TokenConversionAnimation() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [startAnimation, setStartAnimation] = useState(false);
  
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (isInView) {
      setStartAnimation(true);
    }
  }, [isInView]);

  useEffect(() => {
    if (!startAnimation) return;

    const sceneDurations = [3000, 5000, 5000]; // 3s for scene 1, 5s for scenes 2 & 3
    const timeout = setTimeout(() => {
        setSceneIndex(prevIndex => (prevIndex + 1) % 3);
    }, sceneDurations[sceneIndex]);

    return () => clearTimeout(timeout);
  }, [sceneIndex, startAnimation]);


  return (
    <div ref={ref} className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden p-4 min-h-[24rem]">
        <div className="relative w-full h-96">
            <AnimatePresence mode="wait">
                {sceneIndex === 0 && <Scene1 key="scene1" startAnimation={startAnimation} />}
                {sceneIndex === 1 && <Scene2 key="scene2" />}
                {sceneIndex === 2 && <Scene3 key="scene3" />}
            </AnimatePresence>
        </div>
    </div>
  );
}
