
"use client";

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import React from 'react';
import { TokenConversionAnimation } from '@/components/animations/token-conversion';

const steps = [
  { title: "Deposit XAUT", description: "Initiate the process by depositing your XAUT tokens securely into the protocol." },
  { title: "Receive XAU yield", description: "Instantly receive XAU yield, your liquid structured product token, at a 1:1 ratio." },
  { title: "Enter Vault", description: "Deposit your XAU yield into a selected vault to access yield-generating structured products." },
  { title: "Earn Yield", description: "Earn disciplined, on-chain yield denominated in XAU yield from structured product performance." },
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
      className="py-16 md:py-24"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
              Structured Products Flow
            </h2>
            <p className="text-muted-foreground md:text-lg max-w-3xl mx-auto mt-4">
              A transparent, verifiable process from deposit to yield accrual. Each step is recorded on-chain for maximum security and trust.
            </p>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div variants={containerVariants} className="flex flex-col gap-4">
            {steps.map((step, index) => (
              <motion.div key={step.title} variants={itemVariants}>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 h-10 w-10 mt-1 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-bold font-headline">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-foreground font-medium text-lg">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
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
