'use client';

import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { LotteryCard } from '../components/LotteryCard';
import { Trophy, Clock, CheckCircle } from 'lucide-react';
import { MOCK_LOTTERIES, MOCK_PROPERTIES } from '@/lib/constants';
import { Lottery } from '@/lib/types';

export default function LotteriesPage() {
  const [activeTab, setActiveTab] = useState<'active' | 'ended' | 'my-entries'>('active');

  const activeLotteries = MOCK_LOTTERIES.filter(l => l.status === 'active');
  const endedLotteries = MOCK_LOTTERIES.filter(l => l.status === 'ended');
  const myEntries = MOCK_LOTTERIES.slice(0, 1); // Mock user entries

  const handleEnterLottery = async (lotteryId: string, tickets: number) => {
    console.log(`Entering lottery ${lotteryId} with ${tickets} tickets`);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
  };

  const getCurrentLotteries = () => {
    switch (activeTab) {
      case 'active':
        return activeLotteries;
      case 'ended':
        return endedLotteries;
      case 'my-entries':
        return myEntries;
      default:
        return activeLotteries;
    }
  };

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case 'active':
        return <Trophy className="w-4 h-4" />;
      case 'ended':
        return <Clock className="w-4 h-4" />;
      case 'my-entries':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-fg mb-2">Property Lotteries</h1>
          <p className="text-muted">
            Enter lotteries to win fractional ownership tokens of premium real estate
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="metric-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted text-sm">Active Lotteries</p>
                <p className="text-2xl font-bold text-fg">{activeLotteries.length}</p>
              </div>
              <div className="w-12 h-12 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center">
                <Trophy className="w-6 h-6 text-accent" />
              </div>
            </div>
          </div>

          <div className="metric-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted text-sm">Total Prize Value</p>
                <p className="text-2xl font-bold text-fg">$2.4M</p>
              </div>
              <div className="w-12 h-12 bg-success bg-opacity-20 rounded-lg flex items-center justify-center">
                <Trophy className="w-6 h-6 text-success" />
              </div>
            </div>
          </div>

          <div className="metric-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted text-sm">My Entries</p>
                <p className="text-2xl font-bold text-fg">{myEntries.length}</p>
              </div>
              <div className="w-12 h-12 bg-warning bg-opacity-20 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-warning" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="glass-card">
          <div className="flex border-b border-border">
            {[
              { key: 'active', label: 'Active Lotteries' },
              { key: 'ended', label: 'Ended Lotteries' },
              { key: 'my-entries', label: 'My Entries' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors duration-200 ${
                  activeTab === tab.key
                    ? 'text-accent border-b-2 border-accent'
                    : 'text-muted hover:text-fg'
                }`}
              >
                {getTabIcon(tab.key)}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="p-6">
            {getCurrentLotteries().length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-muted bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-8 h-8 text-muted" />
                </div>
                <h3 className="text-lg font-medium text-fg mb-2">
                  {activeTab === 'active' && 'No active lotteries'}
                  {activeTab === 'ended' && 'No ended lotteries'}
                  {activeTab === 'my-entries' && 'No lottery entries yet'}
                </h3>
                <p className="text-muted">
                  {activeTab === 'active' && 'Check back soon for new lottery opportunities'}
                  {activeTab === 'ended' && 'Previous lotteries will appear here'}
                  {activeTab === 'my-entries' && 'Enter a lottery to see your entries here'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {getCurrentLotteries().map((lottery) => {
                  const property = MOCK_PROPERTIES.find(p => p.propertyId === lottery.propertyId);
                  if (!property) return null;
                  
                  return (
                    <LotteryCard
                      key={lottery.lotteryId}
                      lottery={lottery}
                      property={property}
                      onEnter={activeTab === 'active' ? handleEnterLottery : undefined}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
