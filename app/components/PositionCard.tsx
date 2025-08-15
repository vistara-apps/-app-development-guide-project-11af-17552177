'use client';

import { AavePosition } from '@/lib/types';
import { formatCurrency, formatPercentage, getHealthFactorColor } from '@/lib/utils';

interface PositionCardProps {
  position: AavePosition;
  assetPrice?: number;
}

export function PositionCard({ position, assetPrice = 1 }: PositionCardProps) {
  const depositValue = position.amountDeposited * assetPrice;
  const borrowValue = position.amountBorrowed * assetPrice;
  const netValue = depositValue - borrowValue;

  return (
    <div className="aave-card">
      <div className="flex items-center justify-between mb-lg">
        <div className="flex items-center space-x-md">
          <div className="text-2xl">
            {position.assetSymbol === 'USDC' && '💰'}
            {position.assetSymbol === 'ETH' && '⟠'}
            {position.assetSymbol === 'cbETH' && '🔵'}
            {position.assetSymbol === 'DAI' && '💎'}
          </div>
          <div>
            <h3 className="text-headline text-textPrimary">{position.assetSymbol}</h3>
            <p className="text-caption text-textSecondary">
              Last updated: {new Date(position.lastUpdated).toLocaleDateString()}
            </p>
          </div>
        </div>
        {position.currentHealthFactor !== Infinity && (
          <div className="text-right">
            <div className="text-caption text-textSecondary">Health Factor</div>
            <div className={`text-body font-semibold ${getHealthFactorColor(position.currentHealthFactor)}`}>
              {position.currentHealthFactor.toFixed(2)}
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-lg">
        <div className="space-y-md">
          <div>
            <div className="text-caption text-textSecondary">Deposited</div>
            <div className="text-body text-textPrimary font-semibold">
              {position.amountDeposited.toFixed(4)} {position.assetSymbol}
            </div>
            <div className="text-caption text-accent">
              {formatCurrency(depositValue)}
            </div>
          </div>
          {position.apy > 0 && (
            <div>
              <div className="text-caption text-textSecondary">Earning APY</div>
              <div className="text-body text-success font-semibold">
                {formatPercentage(position.apy)}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-md">
          {position.amountBorrowed > 0 ? (
            <>
              <div>
                <div className="text-caption text-textSecondary">Borrowed</div>
                <div className="text-body text-textPrimary font-semibold">
                  {position.amountBorrowed.toFixed(4)} {position.assetSymbol}
                </div>
                <div className="text-caption text-warning">
                  -{formatCurrency(borrowValue)}
                </div>
              </div>
              <div>
                <div className="text-caption text-textSecondary">Borrow APY</div>
                <div className="text-body text-warning font-semibold">
                  {formatPercentage(position.borrowApy)}
                </div>
              </div>
            </>
          ) : (
            <div>
              <div className="text-caption text-textSecondary">Net Position</div>
              <div className="text-body text-accent font-semibold">
                {formatCurrency(netValue)}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-lg pt-lg border-t border-border flex space-x-md">
        <button className="btn-primary flex-1">
          Manage Position
        </button>
        <button className="btn-secondary flex-1">
          View Details
        </button>
      </div>
    </div>
  );
}
