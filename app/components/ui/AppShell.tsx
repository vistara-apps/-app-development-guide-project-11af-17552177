'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: ReactNode;
  variant?: 'default' | 'transparentHeader';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  const headerClass = cn(
    'sticky top-0 z-50 w-full border-b border-border backdrop-blur supports-[backdrop-filter]:bg-bg/60',
    {
      'bg-bg': variant === 'default',
      'bg-transparent': variant === 'transparentHeader',
    }
  );

  return (
    <div className="min-h-screen bg-bg">
      <header className={headerClass}>
        <div className="container-fluid flex h-16 items-center justify-between">
          <div className="flex items-center space-x-lg">
            <h1 className="text-headline text-textPrimary font-bold">
              Aave Maestro
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
