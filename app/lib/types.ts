export interface User {
  userId: string;
  walletAddress: string;
  email?: string;
  createdAt: string;
  planType: 'free' | 'premium';
}

export interface Portfolio {
  portfolioId: string;
  userId: string;
  name: string;
  linkedWalletAddresses: string[];
  createdAt: string;
  positions: AavePosition[];
}

export interface AavePosition {
  positionId: string;
  portfolioId: string;
  assetSymbol: string;
  amountDeposited: number;
  amountBorrowed: number;
  currentHealthFactor: number;
  lastUpdated: string;
  apy: number;
  borrowApy: number;
}

export interface LeaderboardEntry {
  entryId: string;
  userId: string;
  walletAddress: string;
  username?: string;
  performanceMetric: number;
  rank: number;
  totalDeposited: number;
  totalEarned: number;
  updateTimestamp: string;
}

export interface AssetData {
  symbol: string;
  name: string;
  icon: string;
  balance: number;
  depositApy: number;
  borrowApy: number;
  liquidity: number;
  price: number;
}

export interface MicrositeConfig {
  title: string;
  description: string;
  primaryColor: string;
  logo?: string;
  showComparison: boolean;
  traditionalBenchmark: number;
}
