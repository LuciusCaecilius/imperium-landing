
"use client";

import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import React from 'react';

const features = [
  {
    title: "1:1 Backed & Verifiable",
    description: "Mint XAU yield, the structured products tokens always redeemable for its underlying XAUT, fully verifiable on-chain."
  },
  {
    title: "Institutional Yield Engine",
    description: "Access disciplined strategies designed for durable returns, previously exclusive to institutional investors."
  },
  {
    title: "Audited Security",
    description: "Enterprise-grade security through modular, audited smart contracts and deterministic, on-chain accounting."
  },
  {
    title: "On-Chain Verifiability",
    description: "All protocol operations, from minting to yield distribution, are recorded on-chain, providing immutable proof for auditors and partners."
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { ease: [0.22, 1, 0.36, 1], duration: 0.5 }
  },
};

export function FeaturesSection() {
  return (
    <motion.section
      id="features"
      className="py-20 md:py-32 bg-secondary/20"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full bg-black/20 backdrop-blur-sm border-border/30 rounded-2xl shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-primary/20 hover:shadow-2xl hover:border-primary/50 hover:bg-black/30">
                <CardHeader className="p-6 space-y-3">
                  <CardTitle className="font-headline text-lg text-foreground leading-tight">{feature.title}</CardTitle>
                  <CardDescription className="text-muted-foreground text-sm leading-relaxed">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
