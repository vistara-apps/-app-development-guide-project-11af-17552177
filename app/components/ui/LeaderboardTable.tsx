'use client';

import { LeaderboardEntry } from '@/lib/types';
import { formatCurrency, formatPercentage, truncateAddress } from '@/lib/utils';

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  currentUserAddress?: string;
}

export function LeaderboardTable({ entries, currentUserAddress }: LeaderboardTableProps) {
  return (
    <div className="aave-card">
      <h3 className="text-headline text-textPrimary mb-lg">DeFi Performance Leaderboard</h3>
      <div className="space-y-0">
        <div className="grid grid-cols-5 gap-lg py-md text-caption text-textSecondary font-semibold border-b border-border">
          <div>Rank</div>
          <div>User</div>
          <div>Performance</div>
          <div>Total Deposited</div>
          <div>Total Earned</div>
        </div>
        {entries.map((entry) => {
          const isCurrentUser = entry.walletAddress === currentUserAddress;
          return (
            <div 
              key={entry.entryId} 
              className={`leaderboard-row grid grid-cols-5 gap-lg ${
                isCurrentUser ? 'bg-primary/10 border-primary/30' : ''
              }`}
            >
              <div className="flex items-center">
                <span className={`text-body font-semibold ${
                  entry.rank <= 3 ? 'text-accent' : 'text-textPrimary'
                }`}>
                  #{entry.rank}
                </span>
                {entry.rank === 1 && <span className="ml-sm">🏆</span>}
                {entry.rank === 2 && <span className="ml-sm">🥈</span>}
                {entry.rank === 3 && <span className="ml-sm">🥉</span>}
              </div>
              <div className="flex flex-col">
                {entry.username ? (
                  <span className="text-body text-textPrimary font-medium">
                    @{entry.username}
                  </span>
                ) : null}
                <span className="text-caption text-textSecondary">
                  {truncateAddress(entry.walletAddress)}
                </span>
              </div>
              <div className="flex items-center">
                <span className="text-body text-success font-semibold">
                  {formatPercentage(entry.performanceMetric)}
                </span>
              </div>
              <div className="flex items-center">
                <span className="text-body text-textPrimary">
                  {formatCurrency(entry.totalDeposited)}
                </span>
              </div>
              <div className="flex items-center">
                <span className="text-body text-accent font-semibold">
                  {formatCurrency(entry.totalEarned)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
