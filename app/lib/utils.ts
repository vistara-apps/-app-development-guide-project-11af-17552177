import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatPercentage(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value / 100);
}

export function truncateAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function calculateHealthFactor(
  totalCollateral: number,
  totalDebt: number,
  liquidationThreshold: number
): number {
  if (totalDebt === 0) return Infinity;
  return (totalCollateral * liquidationThreshold) / totalDebt;
}

export function getHealthFactorColor(healthFactor: number): string {
  if (healthFactor >= 2) return 'text-success';
  if (healthFactor >= 1.5) return 'text-warning';
  return 'text-error';
}
