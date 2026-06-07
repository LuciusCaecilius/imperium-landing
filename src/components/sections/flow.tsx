
"use client";

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import React from 'react';
import { TokenConversionAnimation } from '@/components/animations/token-conversion';

const steps = [
  { title: "Deposit XAUT", description: "Initiate the process by depositing your XAUT tokens securely into the protocol." },
  { title: "Mint XAU", description: "Instantly receive XAU, a liquid structured product token." },
  { title: "Earn Yield", description: "Deposit into a selected vault to access yield-generating structured products denominated in XAU." },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { ease: [0.22, 1, 0.36, 1], duration: 0.6 }
  },
};

export function FlowSection() {
  return (
    <motion.section
      id="flow"
      className="py-20 md:py-32 relative"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="font-serif text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl text-foreground">
              Structured Products Flow
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto mt-6 leading-relaxed text-balance">
              A transparent, verifiable process from deposit to yield accrual. Each step is recorded on-chain for maximum security and trust.
            </p>
        </motion.div>

        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <motion.div variants={containerVariants} className="flex flex-col gap-8">
            {steps.map((step, index) => (
              <motion.div key={step.title} variants={itemVariants}>
                <div className="flex items-start gap-6 group">
                  <div className="flex-shrink-0 h-12 w-12 mt-1 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-bold font-headline transition-all duration-500 group-hover:bg-primary/20 group-hover:border-primary/50 group-hover:scale-110">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-foreground font-medium text-lg leading-tight">{step.title}</h3>
                    <p className="text-muted-foreground text-sm mt-2 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div variants={itemVariants} className="flex items-center justify-center">
             <div className="w-full min-h-[24rem] rounded-2xl bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center border border-border/30 p-8 backdrop-blur-sm">
                <TokenConversionAnimation />
             </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
