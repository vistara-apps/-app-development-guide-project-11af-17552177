'use client';

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
} from '@coinbase/onchainkit/minikit';
import { useEffect, useState } from 'react';
import { AppShell } from './components/ui/AppShell';
import { WalletConnectButton } from './components/ui/WalletConnectButton';
import { DashboardMetrics } from './components/DashboardMetrics';
import { PortfolioTabs } from './components/ui/PortfolioTabs';
import { LeaderboardTable } from './components/ui/LeaderboardTable';
import { MicrositePreview } from './components/ui/MicrositePreview';
import { FarcasterFrame } from './components/ui/FarcasterFrame';
import { AaveCard } from './components/ui/AaveCard';
import { PositionCard } from './components/PositionCard';
import { mockPortfolios, mockLeaderboard, mockAssets } from './lib/mock-data';
import { formatCurrency, formatPercentage } from './lib/utils';

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  };

  const micrositeConfig = {
    title: 'My DeFi Performance',
    description: 'Showcasing superior returns through Aave protocol',
    primaryColor: '#6366f1',
    showComparison: true,
    traditionalBenchmark: 2.5,
  };

  const portfolioTabs = [
    {
      id: 'conservative',
      label: 'Conservative Growth',
      content: (
        <div className="space-y-lg">
          {mockPortfolios[0].positions.map((position) => (
            <PositionCard
              key={position.positionId}
              position={position}
              assetPrice={mockAssets.find(a => a.symbol === position.assetSymbol)?.price}
            />
          ))}
        </div>
      ),
    },
    {
      id: 'leveraged',
      label: 'Leveraged Strategy',
      content: (
        <div className="space-y-lg">
          {mockPortfolios[1].positions.map((position) => (
            <PositionCard
              key={position.positionId}
              position={position}
              assetPrice={mockAssets.find(a => a.symbol === position.assetSymbol)?.price}
            />
          ))}
        </div>
      ),
    },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <div className="space-y-xl">
            <DashboardMetrics portfolios={mockPortfolios} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
              {mockAssets.slice(0, 4).map((asset) => (
                <AaveCard
                  key={asset.symbol}
                  variant="deposit"
                  title={asset.name}
                  asset={asset.symbol}
                  apy={asset.depositApy}
                  balance={asset.balance}
                  onDeposit={() => console.log(`Deposit ${asset.symbol}`)}
                />
              ))}
            </div>
          </div>
        );

      case 'portfolios':
        return (
          <div className="space-y-xl">
            <div className="text-center">
              <h2 className="text-display text-textPrimary mb-md">Multi-Tenant Portfolios</h2>
              <p className="text-body text-textSecondary">
                Manage multiple Aave strategies from a single dashboard
              </p>
            </div>
            <PortfolioTabs tabs={portfolioTabs} defaultTab="conservative" />
          </div>
        );

      case 'leaderboard':
        return (
          <div className="space-y-xl">
            <div className="text-center">
              <h2 className="text-display text-textPrimary mb-md">DeFi Leaderboard</h2>
              <p className="text-body text-textSecondary">
                See how your Aave performance compares to other users
              </p>
            </div>
            <LeaderboardTable 
              entries={mockLeaderboard}
              currentUserAddress="0x1234567890123456789012345678901234567890"
            />
            <div className="text-center">
              <button className="btn-accent">
                Share on Farcaster
              </button>
            </div>
          </div>
        );

      case 'microsite':
        return (
          <div className="space-y-xl">
            <div className="text-center">
              <h2 className="text-display text-textPrimary mb-md">Brand Microsite</h2>
              <p className="text-body text-textSecondary">
                Customize and share your DeFi performance story
              </p>
            </div>
            <MicrositePreview 
              config={micrositeConfig}
              userPerformance={12.5}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
              <FarcasterFrame
                variant="leaderboardSnapshot"
                data={mockLeaderboard[0]}
              />
              <FarcasterFrame
                variant="performanceComparison"
                data={{
                  defiPerformance: 12.5,
                  traditionalBenchmark: 2.5,
                }}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <AppShell>
      <div className="container-fluid py-xl">
        <div className="flex items-center justify-between mb-xl">
          <div>
            <h1 className="text-display text-textPrimary mb-md">
              Welcome to Aave Maestro
            </h1>
            <p className="text-body text-textSecondary">
              Master your Aave experience with multi-tenant portfolios and performance tracking
            </p>
          </div>
          <div className="flex items-center space-x-md">
            <WalletConnectButton variant="primary" />
            {context && !context.client.added && (
              <button onClick={handleAddFrame} className="btn-secondary">
                Save Frame
              </button>
            )}
            {frameAdded && (
              <div className="text-success text-caption">
                ✓ Saved to Farcaster
              </div>
            )}
          </div>
        </div>

        <nav className="flex space-x-md mb-xl border-b border-border">
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'portfolios', label: 'Portfolios' },
            { id: 'leaderboard', label: 'Leaderboard' },
            { id: 'microsite', label: 'Microsite' },
          ].map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`portfolio-tab ${activeSection === section.id ? 'active' : ''}`}
            >
              {section.label}
            </button>
          ))}
        </nav>

        {renderContent()}

        <footer className="mt-xl pt-xl border-t border-border text-center">
          <button
            className="btn-secondary text-textSecondary"
            onClick={() => openUrl('https://base.org/builders/minikit')}
          >
            Built on Base with MiniKit
          </button>
        </footer>
      </div>
    </AppShell>
  );
}
