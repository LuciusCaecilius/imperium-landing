"use client";

import { motion } from 'framer-motion';
import React from 'react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  },
};

export function AboutSection() {
  return (
    <motion.section
      id="about"
      className="py-20 md:py-32 relative"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container px-4 md:px-6 mx-auto max-w-4xl text-center">
        <motion.div variants={itemVariants} className="space-y-8">
          <h2 className="font-serif text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl text-foreground">
            What is Imperium
          </h2>
          <div className="space-y-6 text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
             <motion.p variants={itemVariants} className="text-balance">
              Imperium is a yield hub designed to unlock institutional-grade returns on gold-backed assets.
             </motion.p>
             <motion.p variants={itemVariants} className="text-balance">
              Deposit XAUT to mint XAU, the protocol's secure yield vaults to access the institutional disciplined, on-chain yield.
             </motion.p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
