
"use client";

import Link from 'next/link';
import { Github, Send } from 'lucide-react';
import React from 'react';

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="currentColor"
      {...props}
    >
      <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8l164.9-199.9L26.8 48h145.6l105.7 141.6L389.2 48zM364.4 421.8h39.1L151.1 88h-42l255.3 333.8z" />
    </svg>
  );

export function Footer() {
  const socialLinks = [
    { href: "#", icon: <Github className="h-5 w-5" />, label: "GitHub" },
    { href: "https://x.com/Imperiumgold?t=bU_ZK5A73g3S-AAidqDAyA&s=09", icon: <XIcon className="h-5 w-5" />, label: "X.com" },
    { href: "#", icon: <Send className="h-5 w-5" />, label: "Telegram" },
  ];

  const [year, setYear] = React.useState(new Date().getFullYear());

  React.useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-border/50">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors">Docs</Link>
            <Link href="#" className="hover:text-primary transition-colors">Audit Report</Link>
            <div className="flex gap-4 items-center">
              {socialLinks.map(link => (
                <Link key={link.label} href={link.href} aria-label={link.label} className="text-muted-foreground hover:text-primary transition-colors" target="_blank" rel="noopener noreferrer">
                  {link.icon}
                </Link>
              ))}
            </div>
          </div>
          <div className="text-center md:text-right">
            <p className="text-xs text-muted-foreground max-w-xs">
              Imperium is a decentralized financial protocol. Users assume all risks associated with its use. Information provided is not financial, investment, or legal advice.
            </p>
            <p className="text-xs text-muted-foreground mt-1">&copy; {year} Imperium Protocol. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
