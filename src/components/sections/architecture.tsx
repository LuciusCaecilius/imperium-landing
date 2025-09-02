
"use client";

import { motion } from 'framer-motion';
import { ShieldCheck, Layers, Share2 } from 'lucide-react';
import React from 'react';

const architectureItems = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: 'Security-First Design',
    description: 'Built on audited, modular smart contracts, our architecture minimizes risk at every layer. Deterministic accounting and isolated components provide enterprise-grade security and peace of mind.'
  },
  {
    icon: <Layers className="w-8 h-8 text-primary" />,
    title: 'Modular & Composable',
    description: 'The protocol is engineered for composability. New structured product vaults and yield strategies can be seamlessly integrated without altering the core logic, ensuring adaptability and future-proofing.'
  },
  {
    icon: <Share2 className="w-8 h-8 text-primary" />,
    title: 'Transparent & Verifiable',
    description: 'Every transaction, reserve, and performance metric is recorded on-chain. We provide full transparency for auditors, partners, and users to verify protocol health and performance independently.'
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function ArchitectureSection() {
  return (
    <motion.section
      id="architecture"
      className="py-16 md:py-24 bg-secondary/30"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container px-4 md:px-6 mx-auto max-w-5xl">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="font-serif text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
            Engineered for Trust
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg max-w-3xl mx-auto">
            Our protocol is built on a foundation of security, transparency, and modularity to meet the rigorous demands of institutional finance.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {architectureItems.map((item, index) => (
            <motion.div key={index} variants={itemVariants} className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-4 border border-primary/20">
                {item.icon}
              </div>
              <h3 className="text-xl font-headline font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
