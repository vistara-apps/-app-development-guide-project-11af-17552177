'use client';

import { MicrositeConfig } from '@/lib/types';
import { formatPercentage } from '@/lib/utils';

interface MicrositePreviewProps {
  config: MicrositeConfig;
  userPerformance: number;
}

export function MicrositePreview({ config, userPerformance }: MicrositePreviewProps) {
  const outperformance = userPerformance - config.traditionalBenchmark;

  return (
    <div className="aave-card">
      <div className="space-y-lg">
        <div className="text-center">
          <h2 className="text-headline text-textPrimary mb-md">{config.title}</h2>
          <p className="text-body text-textSecondary">{config.description}</p>
        </div>
        
        {config.showComparison && (
          <div className="grid grid-cols-3 gap-lg">
            <div className="metric-card text-center">
              <div className="text-display text-accent font-bold">
                {formatPercentage(userPerformance)}
              </div>
              <div className="text-caption text-textSecondary">DeFi Performance</div>
            </div>
            
            <div className="metric-card text-center">
              <div className="text-display text-textSecondary font-bold">
                {formatPercentage(config.traditionalBenchmark)}
              </div>
              <div className="text-caption text-textSecondary">Traditional Finance</div>
            </div>
            
            <div className="metric-card text-center">
              <div className={`text-display font-bold ${
                outperformance > 0 ? 'text-success' : 'text-error'
              }`}>
                {outperformance > 0 ? '+' : ''}{formatPercentage(outperformance)}
              </div>
              <div className="text-caption text-textSecondary">Outperformance</div>
            </div>
          </div>
        )}
        
        <div className="text-center">
          <button className="btn-accent">
            Share Your Performance
          </button>
        </div>
      </div>
    </div>
  );
}
