'use client';

import { Portfolio } from '@/lib/types';
import { formatCurrency, formatPercentage } from '@/lib/utils';
import { AaveCard } from './ui/AaveCard';

interface DashboardMetricsProps {
  portfolios: Portfolio[];
}

export function DashboardMetrics({ portfolios }: DashboardMetricsProps) {
  // Calculate total metrics across all portfolios
  const totalDeposited = portfolios.reduce((total, portfolio) => {
    return total + portfolio.positions.reduce((sum, position) => sum + position.amountDeposited, 0);
  }, 0);

  const totalBorrowed = portfolios.reduce((total, portfolio) => {
    return total + portfolio.positions.reduce((sum, position) => sum + position.amountBorrowed, 0);
  }, 0);

  const netWorth = totalDeposited - totalBorrowed;

  // Calculate weighted average APY
  const weightedApy = portfolios.reduce((total, portfolio) => {
    return total + portfolio.positions.reduce((sum, position) => {
      return sum + (position.apy * position.amountDeposited);
    }, 0);
  }, 0) / totalDeposited;

  const estimatedMonthlyEarnings = (netWorth * weightedApy) / 12 / 100;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
      <AaveCard
        variant="stats"
        title="Net Worth"
        value={netWorth}
        subtitle="Total Portfolio Value"
        trend={netWorth > 0 ? 'up' : 'neutral'}
      />
      
      <AaveCard
        variant="stats"
        title="Total Deposited"
        value={totalDeposited}
        subtitle="Across All Portfolios"
        trend="up"
      />
      
      <AaveCard
        variant="stats"
        title="Average APY"
        value={`${weightedApy.toFixed(2)}%`}
        subtitle="Weighted by Deposits"
        trend={weightedApy > 5 ? 'up' : 'neutral'}
      />
      
      <AaveCard
        variant="stats"
        title="Monthly Earnings"
        value={estimatedMonthlyEarnings}
        subtitle="Estimated Income"
        trend="up"
      />
    </div>
  );
}
