
"use client";

import { motion } from 'framer-motion';
import { LaunchButton } from '@/components/ui/launch-button';
import { ArrowRight } from 'lucide-react';
import React from 'react';

const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  },
};

export function CtaSection() {
  return (
    <motion.section
      id="cta"
      className="py-16 md:py-24 lg:py-32 bg-secondary/50"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      <div className="container mx-auto px-4 md:px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-headline tracking-tighter sm:text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            The Yield Standard for Gold has Arrived.
          </h2>
          <div className="mt-8">
            <LaunchButton size="lg" className="rounded-2xl">
                <ArrowRight className="ml-2 h-5 w-5" />
            </LaunchButton>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
