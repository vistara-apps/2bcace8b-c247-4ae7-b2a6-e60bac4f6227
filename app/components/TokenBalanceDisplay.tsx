'use client';

import { TrendingUp, TrendingDown, DollarSign, Percent } from 'lucide-react';
import { UserPortfolio } from '@/lib/types';
import { formatCurrency, formatPercentage } from '@/lib/utils';

interface TokenBalanceDisplayProps {
  portfolio: UserPortfolio;
  variant?: 'default';
}

export function TokenBalanceDisplay({ portfolio, variant = 'default' }: TokenBalanceDisplayProps) {
  const yieldChange = 0.12; // Mock 12% increase

  return (
    <div className="space-y-6">
      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="metric-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Total Portfolio Value</p>
              <p className="text-2xl font-bold text-fg">{formatCurrency(portfolio.totalValue)}</p>
            </div>
            <div className="w-12 h-12 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Total Tokens</p>
              <p className="text-2xl font-bold text-fg">{portfolio.totalTokens}</p>
            </div>
            <div className="w-12 h-12 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Monthly Yield</p>
              <p className="text-2xl font-bold text-success">{formatCurrency(portfolio.monthlyYield)}</p>
              <div className="flex items-center mt-1">
                <TrendingUp className="w-4 h-4 text-success mr-1" />
                <span className="text-success text-sm">+{formatPercentage(yieldChange)}</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-success bg-opacity-20 rounded-lg flex items-center justify-center">
              <Percent className="w-6 h-6 text-success" />
            </div>
          </div>
        </div>
      </div>

      {/* Property Holdings */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-fg mb-4">Property Holdings</h3>
        
        {portfolio.properties.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-muted bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-muted" />
            </div>
            <p className="text-muted">No property tokens yet</p>
            <p className="text-muted text-sm mt-1">Start by entering a lottery or buying tokens</p>
          </div>
        ) : (
          <div className="space-y-4">
            {portfolio.properties.map((holding, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-surface bg-opacity-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-fg">{holding.property.address}</h4>
                  <p className="text-muted text-sm">{holding.property.location}</p>
                  <div className="flex items-center mt-2 space-x-4">
                    <span className="text-sm text-muted">
                      {holding.tokens} tokens
                    </span>
                    <span className="text-sm text-success">
                      {formatPercentage(holding.yield)} yield
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-fg">{formatCurrency(holding.value)}</p>
                  <p className="text-success text-sm">+{formatCurrency(holding.yield * holding.value)}/mo</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
