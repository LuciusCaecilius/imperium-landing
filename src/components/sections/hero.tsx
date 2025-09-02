
"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { GoldBar } from '@/components/ui/gold-bar';
import React, { useEffect, useState } from 'react';
import { LaunchButton } from '../ui/launch-button';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = (delay: number) => ({
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  },
});

function AnimatedCounter({ to, isCurrency, unit }: { to: number; isCurrency: boolean; unit?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Set the initial state on the client to avoid hydration mismatch
    setCount(100);

    const animation = (startTime: number) => {
      const duration = 1600;
      const currentTime = performance.now();
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 4); // easeOutQuart
      
      const startValue = 100;
      const currentValue = startValue + easedProgress * (to - startValue);

      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(() => animation(startTime));
      } else {
        setCount(to);
      }
    };
    
    let frameId = requestAnimationFrame(() => animation(performance.now()));
    
    return () => cancelAnimationFrame(frameId);
  }, [to]);
  
  if (count === 0) {
    // Render a placeholder or nothing on the server
    return <span>{isCurrency && '$'}100.0{unit}</span>;
  }
  
  const formatNumber = (num: number) => {
    return isCurrency ? num.toFixed(1) : Math.round(num);
  }

  return (
    <span>
      {isCurrency && '$'}
      {formatNumber(count)}
      {unit}
    </span>
  );
}

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[80vh] lg:min-h-screen flex items-center overflow-hidden">
      <div className="container px-4 md:px-6 z-10 pt-32 pb-16 lg:pt-40">
        <motion.div
          className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="flex flex-col items-start space-y-6 text-left z-10">
            <motion.h1
              className="text-4xl font-headline font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-foreground"
              variants={itemVariants(0)}
            >
              The Yield Standard for Gold.
            </motion.h1>
            <motion.p
              className="max-w-xl text-muted-foreground text-base sm:text-lg"
              variants={itemVariants(0.1)}
            >
              For years, gold has been the ultimate store of value, but it has never been a source of yield. Until now. Imperium unlocks the productive power of gold, offering secure, on-chain yield.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              variants={itemVariants(0.2)}
            >
              <LaunchButton size="lg" className="rounded-2xl" />
              <Button size="lg" variant="outline" className="rounded-2xl" asChild>
                <Link href="#">Read Docs</Link>
              </Button>
            </motion.div>
             <motion.div
              className="text-sm text-muted-foreground pt-4 flex items-center gap-4"
              variants={itemVariants(0.3)}
            >
              <span className="font-bold">Total Value Locked:</span>
              <span className="font-headline text-2xl text-primary">
                <AnimatedCounter to={125.6} isCurrency={true} unit="M" />
              </span>
            </motion.div>
          </div>
          
          <div className="absolute inset-0 -z-10 flex items-center justify-center lg:static lg:z-auto">
             <div className="relative w-full h-full lg:min-h-[400px]">
                <GoldBar />
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
