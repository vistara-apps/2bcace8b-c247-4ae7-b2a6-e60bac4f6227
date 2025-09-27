'use client';

import { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { PropertyCard } from './components/PropertyCard';
import { LotteryCard } from './components/LotteryCard';
import { TokenBalanceDisplay } from './components/TokenBalanceDisplay';
import { KYCStatusIndicator } from './components/KYCStatusIndicator';
import { TrendingUp, Trophy, Building, Users } from 'lucide-react';
import { MOCK_PROPERTIES, MOCK_LOTTERIES } from '@/lib/constants';
import { User, UserPortfolio } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

export default function HomePage() {
  const [user, setUser] = useState<User>({
    userId: '1',
    walletAddress: '0x1234...5678',
    kycStatus: 'pending',
    role: 'investor',
  });

  const [portfolio] = useState<UserPortfolio>({
    totalValue: 25000,
    totalTokens: 150,
    monthlyYield: 1250,
    properties: [
      {
        property: MOCK_PROPERTIES[1],
        tokens: 50,
        value: 15000,
        yield: 0.08,
      },
      {
        property: MOCK_PROPERTIES[0],
        tokens: 100,
        value: 10000,
        yield: 0.06,
      },
    ],
  });

  const handleEnterLottery = async (lotteryId: string, tickets: number) => {
    console.log(`Entering lottery ${lotteryId} with ${tickets} tickets`);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
  };

  const handleStartKYC = () => {
    console.log('Starting KYC process');
    setUser(prev => ({ ...prev, kycStatus: 'pending' }));
  };

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="text-center py-12 bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl border border-accent/20">
          <h1 className="text-4xl md:text-6xl font-bold text-gradient mb-4">
            Fractional Futures
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto mb-8">
            Own a piece of real estate, powered by blockchain lotteries.
            Democratizing property investment through tokenization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              Explore Properties
            </button>
            <button className="btn-secondary">
              Learn More
            </button>
          </div>
        </div>

        {/* Platform Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="metric-card text-center">
            <div className="w-12 h-12 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Building className="w-6 h-6 text-accent" />
            </div>
            <div className="text-2xl font-bold text-fg">12</div>
            <div className="text-muted text-sm">Properties</div>
          </div>
          <div className="metric-card text-center">
            <div className="w-12 h-12 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Trophy className="w-6 h-6 text-accent" />
            </div>
            <div className="text-2xl font-bold text-fg">8</div>
            <div className="text-muted text-sm">Active Lotteries</div>
          </div>
          <div className="metric-card text-center">
            <div className="w-12 h-12 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <div className="text-2xl font-bold text-fg">1,247</div>
            <div className="text-muted text-sm">Investors</div>
          </div>
          <div className="metric-card text-center">
            <div className="w-12 h-12 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <div className="text-2xl font-bold text-fg">{formatCurrency(15200000)}</div>
            <div className="text-muted text-sm">Total Value</div>
          </div>
        </div>

        {/* KYC Status */}
        <KYCStatusIndicator user={user} onStartKYC={handleStartKYC} />

        {/* Portfolio Overview */}
        {user.kycStatus === 'approved' && (
          <div>
            <h2 className="text-2xl font-semibold text-fg mb-6">Your Portfolio</h2>
            <TokenBalanceDisplay portfolio={portfolio} />
          </div>
        )}

        {/* Active Lotteries */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-fg">Active Lotteries</h2>
            <button className="btn-secondary">View All</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_LOTTERIES.map((lottery) => {
              const property = MOCK_PROPERTIES.find(p => p.propertyId === lottery.propertyId);
              if (!property) return null;
              
              return (
                <LotteryCard
                  key={lottery.lotteryId}
                  lottery={lottery}
                  property={property}
                  onEnter={user.kycStatus === 'approved' ? handleEnterLottery : undefined}
                />
              );
            })}
          </div>
        </div>

        {/* Featured Properties */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-fg">Featured Properties</h2>
            <button className="btn-secondary">View Marketplace</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_PROPERTIES.slice(0, 3).map((property) => (
              <PropertyCard
                key={property.propertyId}
                property={property}
                token={{
                  tokenId: `token-${property.propertyId}`,
                  propertyId: property.propertyId,
                  totalSupply: 1000,
                  circulatingSupply: 650,
                  tokenType: 'ERC20',
                  pricePerToken: property.valuation / 1000,
                  currentYield: 0.08,
                }}
                actionLabel="View Details"
                onAction={() => console.log(`View property ${property.propertyId}`)}
              />
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
