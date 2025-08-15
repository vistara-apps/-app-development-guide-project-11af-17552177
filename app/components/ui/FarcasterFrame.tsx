'use client';

import { LeaderboardEntry } from '@/lib/types';
import { formatPercentage, formatCurrency } from '@/lib/utils';

interface FarcasterFrameProps {
  variant: 'leaderboardSnapshot' | 'performanceComparison';
  data: any;
}

export function FarcasterFrame({ variant, data }: FarcasterFrameProps) {
  if (variant === 'leaderboardSnapshot') {
    const entry: LeaderboardEntry = data;
    
    return (
      <div className="aave-card bg-gradient-to-br from-primary/20 to-accent/20 border-primary/30">
        <div className="text-center space-y-lg">
          <div className="text-caption text-textSecondary">Aave Maestro Leaderboard</div>
          
          <div className="space-y-md">
            <div className="text-display text-accent font-bold">#{entry.rank}</div>
            <div className="text-headline text-textPrimary">
              {entry.username ? `@${entry.username}` : 'Anonymous'}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-lg">
            <div className="metric-card">
              <div className="text-body text-success font-bold">
                {formatPercentage(entry.performanceMetric)}
              </div>
              <div className="text-caption text-textSecondary">Performance</div>
            </div>
            <div className="metric-card">
              <div className="text-body text-accent font-bold">
                {formatCurrency(entry.totalEarned)}
              </div>
              <div className="text-caption text-textSecondary">Total Earned</div>
            </div>
          </div>
          
          <div className="text-caption text-textSecondary">
            🚀 Powered by Aave on Base
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'performanceComparison') {
    const { defiPerformance, traditionalBenchmark } = data;
    const outperformance = defiPerformance - traditionalBenchmark;
    
    return (
      <div className="aave-card bg-gradient-to-br from-accent/20 to-primary/20 border-accent/30">
        <div className="text-center space-y-lg">
          <div className="text-caption text-textSecondary">DeFi vs Traditional Finance</div>
          
          <div className="grid grid-cols-2 gap-lg">
            <div className="metric-card">
              <div className="text-body text-accent font-bold">
                {formatPercentage(defiPerformance)}
              </div>
              <div className="text-caption text-textSecondary">DeFi (Aave)</div>
            </div>
            <div className="metric-card">
              <div className="text-body text-textSecondary font-bold">
                {formatPercentage(traditionalBenchmark)}
              </div>
              <div className="text-caption text-textSecondary">Traditional</div>
            </div>
          </div>
          
          <div className="space-y-md">
            <div className={`text-display font-bold ${
              outperformance > 0 ? 'text-success' : 'text-error'
            }`}>
              {outperformance > 0 ? '+' : ''}{formatPercentage(outperformance)}
            </div>
            <div className="text-caption text-textSecondary">Outperformance</div>
          </div>
          
          <div className="text-caption text-textSecondary">
            🌟 Start earning with Aave Maestro
          </div>
        </div>
      </div>
    );
  }

  return null;
}
