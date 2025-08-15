'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface PortfolioTabsProps {
  tabs: Tab[];
  defaultTab?: string;
  className?: string;
}

export function PortfolioTabs({ tabs, defaultTab, className }: PortfolioTabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const activeTabContent = tabs.find(tab => tab.id === activeTab)?.content;

  return (
    <div className={cn('w-full', className)}>
      <div className="flex space-x-sm mb-xl border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'portfolio-tab',
              activeTab === tab.id && 'active'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="animate-fade-in">
        {activeTabContent}
      </div>
    </div>
  );
}
