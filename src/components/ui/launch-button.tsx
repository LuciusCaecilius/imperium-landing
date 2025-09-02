
"use client";

import React, { useState } from 'react';
import { Button, ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface LaunchButtonProps extends ButtonProps {
  isMenuItem?: boolean;
}

export function LaunchButton({ children, className, isMenuItem = false, ...props }: LaunchButtonProps) {
  const [buttonText, setButtonText] = useState('Launch App');
  const [isComingSoon, setIsComingSoon] = useState(false);

  const handleLaunchClick = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    e.preventDefault();
    if (isComingSoon) return;

    setButtonText('Coming Soon');
    setIsComingSoon(true);
    setTimeout(() => {
      setButtonText('Launch App');
      setIsComingSoon(false);
    }, 2000);
  };

  if (isMenuItem) {
    return (
       <a href="#" onClick={handleLaunchClick} className={cn(`w-full font-bold text-primary`, isComingSoon ? 'cursor-not-allowed opacity-50' : '', className)}>
            {buttonText}
            {children}
       </a>
    )
  }

  return (
    <Button onClick={handleLaunchClick} disabled={isComingSoon} className={className} {...props}>
      {buttonText}
      {children}
    </Button>
  );
}
