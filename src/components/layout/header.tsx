
"use client";

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { motion, AnimatePresence } from 'framer-motion';
import { LaunchButton } from '@/components/ui/launch-button';
import { Button } from '@/components/ui/button';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#features', label: 'Features' },
  { href: '#architecture', label: 'Architecture' },
];

const menuVariants = {
  hidden: { opacity: 0, y: -20, display: 'none' },
  visible: {
    opacity: 1,
    y: 0,
    display: 'block',
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.05,
    },
  },
};

const menuItemVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0 },
};

const iconVariants = {
  hidden: { opacity: 0, rotate: -45, scale: 0.8 },
  visible: { opacity: 1, rotate: 0, scale: 1 },
};

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4">
      <div className="container mx-auto">
        <div className="flex h-16 items-center justify-between rounded-full bg-black/50 backdrop-blur-xl border border-border/30 px-4 md:px-6 shadow-2xl shadow-black/30">
          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label="Imperium Protocol Home"
          >
            <Image src="/logo.svg" alt="Imperium Protocol Logo" width={48} height={48} priority />
            <span className="text-xl font-bold font-headline text-foreground">
              Imperium
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                {link.label}
              </Link>
            ))}
             <LaunchButton size="sm" className="rounded-xl" />
          </nav>


          <div className="md:hidden">
            <DropdownMenu onOpenChange={setIsMenuOpen}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <div className="w-6 h-6 flex items-center justify-center">
                    <AnimatePresence mode="wait" initial={false}>
                      {isMenuOpen ? (
                        <motion.div
                          key="x"
                          variants={iconVariants}
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                          transition={{ duration: 0.2 }}
                        >
                          <X className="h-6 w-6" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="menu"
                          variants={iconVariants}
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                          transition={{ duration: 0.2 }}
                        >
                          <Menu className="h-6 w-6" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <span className="sr-only">Open navigation menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                onCloseAutoFocus={(e) => e.preventDefault()}
                align="end"
                className="mt-2 w-56 rounded-2xl bg-black/50 backdrop-blur-xl border-border/30 shadow-2xl shadow-black/30 text-foreground"
                asChild
              >
                <motion.div
                  variants={menuVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                >
                  {navLinks.map((link) => (
                    <DropdownMenuItem key={link.href} asChild>
                      <motion.div variants={menuItemVariants}>
                        <Link href={link.href} className="w-full">
                          {link.label}
                        </Link>
                      </motion.div>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator className="bg-border/30"/>
                  <DropdownMenuItem asChild>
                     <motion.div variants={menuItemVariants}>
                        <LaunchButton isMenuItem={true} />
                     </motion.div>
                  </DropdownMenuItem>
                </motion.div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
