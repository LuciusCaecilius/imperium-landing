
"use client";

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { LaunchButton } from '@/components/ui/launch-button';

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      ease: [0.22, 1, 0.36, 1], 
      duration: 0.8
    }
  },
};


export function CtaSection() {
  return (
    <motion.section
      id="cta"
      className="py-24 md:py-32 lg:py-40 bg-gradient-to-b from-secondary/30 to-secondary/10 relative overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      <div className="container mx-auto px-4 md:px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-headline tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent leading-tight">
            The Yield Standard of Gold has Arrived.
          </h2>
          <div className="mt-10">
            <LaunchButton size="lg" className="rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/30">
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </LaunchButton>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
