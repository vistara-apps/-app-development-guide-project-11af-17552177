'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { formatCurrency, formatPercentage } from '@/lib/utils';

interface AaveCardProps {
  variant: 'deposit' | 'borrow' | 'stats';
  title: string;
  children?: ReactNode;
  className?: string;
}

interface DepositCardProps extends Omit<AaveCardProps, 'variant'> {
  variant: 'deposit';
  asset: string;
  apy: number;
  balance: number;
  onDeposit?: () => void;
}

interface BorrowCardProps extends Omit<AaveCardProps, 'variant'> {
  variant: 'borrow';
  asset: string;
  apy: number;
  available: number;
  onBorrow?: () => void;
}

interface StatsCardProps extends Omit<AaveCardProps, 'variant'> {
  variant: 'stats';
  value: string | number;
  subtitle: string;
  trend?: 'up' | 'down' | 'neutral';
}

type AaveCardVariantProps = DepositCardProps | BorrowCardProps | StatsCardProps;

export function AaveCard(props: AaveCardVariantProps) {
  const baseClasses = 'aave-card animate-fade-in hover:shadow-glow transition-all duration-200';
  
  if (props.variant === 'deposit') {
    return (
      <div className={cn(baseClasses, props.className)}>
        <div className="flex items-center justify-between mb-lg">
          <h3 className="text-headline text-textPrimary">{props.title}</h3>
          <div className="text-success font-semibold">
            {formatPercentage(props.apy)} APY
          </div>
        </div>
        <div className="space-y-md">
          <div className="flex justify-between text-caption">
            <span className="text-textSecondary">Available Balance</span>
            <span className="text-textPrimary">{formatCurrency(props.balance)}</span>
          </div>
          <button 
            onClick={props.onDeposit}
            className="btn-primary w-full"
          >
            Deposit {props.asset}
          </button>
        </div>
        {props.children}
      </div>
    );
  }

  if (props.variant === 'borrow') {
    return (
      <div className={cn(baseClasses, props.className)}>
        <div className="flex items-center justify-between mb-lg">
          <h3 className="text-headline text-textPrimary">{props.title}</h3>
          <div className="text-warning font-semibold">
            {formatPercentage(props.apy)} APY
          </div>
        </div>
        <div className="space-y-md">
          <div className="flex justify-between text-caption">
            <span className="text-textSecondary">Available to Borrow</span>
            <span className="text-textPrimary">{formatCurrency(props.available)}</span>
          </div>
          <button 
            onClick={props.onBorrow}
            className="btn-secondary w-full"
          >
            Borrow {props.asset}
          </button>
        </div>
        {props.children}
      </div>
    );
  }

  if (props.variant === 'stats') {
    const trendColors = {
      up: 'text-success',
      down: 'text-error',
      neutral: 'text-textSecondary',
    };

    return (
      <div className={cn(baseClasses, props.className)}>
        <div className="text-center">
          <div className={cn('text-display font-bold mb-sm', 
            props.trend ? trendColors[props.trend] : 'text-textPrimary'
          )}>
            {typeof props.value === 'number' ? formatCurrency(props.value) : props.value}
          </div>
          <div className="text-caption text-textSecondary">{props.subtitle}</div>
        </div>
        {props.children}
      </div>
    );
  }

  return null;
}
