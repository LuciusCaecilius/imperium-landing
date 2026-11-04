
"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { LaunchButton } from '../ui/launch-button';
import dynamic from 'next/dynamic';

const GoldBar = dynamic(() => import('@/components/ui/gold-bar').then(mod => mod.GoldBar), {
  ssr: false,
  loading: () => <div className="absolute inset-0 z-0" />
});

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
  const { scrollY } = useScroll();
  const visualY = useTransform(scrollY, [0, 700], [0, 120]);
  const visualScale = useTransform(scrollY, [0, 700], [1, 1.08]);
  const contentY = useTransform(scrollY, [0, 500], [0, -40]);

  return (
    <section className="relative flex min-h-[85vh] w-full items-center overflow-hidden lg:min-h-screen">
      <motion.div className="container z-10 px-4 pb-20 pt-32 md:px-6 lg:pt-44" style={{ y: contentY }}>
        <motion.div
          className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="flex flex-col items-start space-y-8 text-left z-10">
            <motion.h1
              className="text-4xl font-headline font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-foreground leading-tight text-balance"
              variants={itemVariants(0)}
            >
              The Yield Standard of Gold.
            </motion.h1>
            <motion.p
              className="max-w-xl text-muted-foreground text-base sm:text-lg md:text-xl leading-relaxed"
              variants={itemVariants(0.1)}
            >
              For years, gold has been the ultimate store of value, but it has never been a source of yield. Until now. Imperium unlocks the productive power of gold, offering secure, on-chain yield.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-4"
              variants={itemVariants(0.2)}
            >
              <LaunchButton size="lg" className="rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/30" />
              <Button size="lg" variant="outline" className="rounded-2xl transition-all duration-300 hover:border-primary/70 hover:text-primary" asChild>
                <Link href="https://docs.imperium.gold/">Read Docs</Link>
              </Button>
            </motion.div>
          </div>
          
          <motion.div className="absolute inset-0 -z-10 flex items-center justify-center lg:static lg:z-auto" style={{ y: visualY, scale: visualScale }}>
             <div className="relative h-full w-full lg:min-h-[400px]">
                <GoldBar />
             </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
