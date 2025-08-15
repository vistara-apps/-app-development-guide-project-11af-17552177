'use client';

import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from '@coinbase/onchainkit/wallet';
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from '@coinbase/onchainkit/identity';
import { cn } from '@/lib/utils';

interface WalletConnectButtonProps {
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function WalletConnectButton({ variant = 'primary', className }: WalletConnectButtonProps) {
  const buttonClass = cn(
    'transition-all duration-200',
    variant === 'primary' ? 'btn-primary' : 'btn-secondary',
    className
  );

  return (
    <Wallet className="z-10">
      <ConnectWallet className={buttonClass}>
        <span>Connect Wallet</span>
      </ConnectWallet>
      <WalletDropdown>
        <Identity className="px-lg pt-lg pb-md" hasCopyAddressOnClick>
          <Avatar className="h-8 w-8" />
          <Name className="text-textPrimary font-medium" />
          <Address className="text-textSecondary text-caption" />
          <EthBalance className="text-textSecondary text-caption" />
        </Identity>
        <WalletDropdownDisconnect className="text-error hover:bg-error/10" />
      </WalletDropdown>
    </Wallet>
  );
}
