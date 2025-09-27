'use client';

import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { TokenBalanceDisplay } from '../components/TokenBalanceDisplay';
import { TrendingUp, Download, Calendar, DollarSign } from 'lucide-react';
import { MOCK_PROPERTIES, TRANSACTION_TYPES } from '@/lib/constants';
import { UserPortfolio, Transaction } from '@/lib/types';
import { formatCurrency, formatDateTime } from '@/lib/utils';

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'yields'>('overview');

  const portfolio: UserPortfolio = {
    totalValue: 45000,
    totalTokens: 275,
    monthlyYield: 2100,
    properties: [
      {
        property: MOCK_PROPERTIES[0],
        tokens: 125,
        value: 25000,
        yield: 0.08,
      },
      {
        property: MOCK_PROPERTIES[1],
        tokens: 100,
        value: 15000,
        yield: 0.06,
      },
      {
        property: MOCK_PROPERTIES[2],
        tokens: 50,
        value: 5000,
        yield: 0.10,
      },
    ],
  };

  const mockTransactions: Transaction[] = [
    {
      transactionId: '1',
      userId: '1',
      type: 'lottery_entry',
      amount: 500,
      timestamp: '2024-01-15T10:30:00Z',
      status: 'completed',
      txHash: '0xabc123...',
    },
    {
      transactionId: '2',
      userId: '1',
      type: 'yield_distribution',
      amount: 1200,
      timestamp: '2024-01-10T09:00:00Z',
      status: 'completed',
      txHash: '0xdef456...',
    },
    {
      transactionId: '3',
      userId: '1',
      type: 'token_purchase',
      amount: 15000,
      timestamp: '2024-01-05T14:20:00Z',
      status: 'completed',
      txHash: '0xghi789...',
    },
  ];

  const getTransactionIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'lottery_entry':
        return '🎲';
      case 'token_purchase':
        return '💰';
      case 'token_sale':
        return '💸';
      case 'yield_distribution':
        return '📈';
      default:
        return '💳';
    }
  };

  const getTransactionColor = (type: Transaction['type']) => {
    switch (type) {
      case 'yield_distribution':
        return 'text-success';
      case 'token_sale':
        return 'text-success';
      case 'lottery_entry':
      case 'token_purchase':
        return 'text-warning';
      default:
        return 'text-muted';
    }
  };

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-fg mb-2">Portfolio</h1>
            <p className="text-muted">
              Track your real estate investments and earnings
            </p>
          </div>
          <button className="btn-secondary flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="glass-card">
          <div className="flex border-b border-border">
            {[
              { key: 'overview', label: 'Overview', icon: TrendingUp },
              { key: 'transactions', label: 'Transactions', icon: Calendar },
              { key: 'yields', label: 'Yield History', icon: DollarSign },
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
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <TokenBalanceDisplay portfolio={portfolio} />
            )}

            {/* Transactions Tab */}
            {activeTab === 'transactions' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-fg">Recent Transactions</h3>
                  <button className="btn-secondary text-sm">View All</button>
                </div>
                
                <div className="space-y-3">
                  {mockTransactions.map((transaction) => (
                    <div
                      key={transaction.transactionId}
                      className="flex items-center justify-between p-4 bg-surface bg-opacity-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="text-2xl">
                          {getTransactionIcon(transaction.type)}
                        </div>
                        <div>
                          <div className="font-medium text-fg">
                            {TRANSACTION_TYPES[transaction.type]}
                          </div>
                          <div className="text-muted text-sm">
                            {formatDateTime(transaction.timestamp)}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`font-semibold ${getTransactionColor(transaction.type)}`}>
                          {transaction.type === 'yield_distribution' || transaction.type === 'token_sale' ? '+' : '-'}
                          {formatCurrency(transaction.amount)}
                        </div>
                        <div className="text-muted text-sm">
                          {transaction.status === 'completed' ? 'Completed' : 'Pending'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Yields Tab */}
            {activeTab === 'yields' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-fg">Yield Performance</h3>
                  <select className="input-field">
                    <option>Last 12 months</option>
                    <option>Last 6 months</option>
                    <option>Last 3 months</option>
                  </select>
                </div>

                {/* Yield Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="metric-card">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-success">{formatCurrency(2100)}</div>
                      <div className="text-muted text-sm">Monthly Yield</div>
                    </div>
                  </div>
                  <div className="metric-card">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-success">{formatCurrency(25200)}</div>
                      <div className="text-muted text-sm">Annual Yield</div>
                    </div>
                  </div>
                  <div className="metric-card">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent">7.8%</div>
                      <div className="text-muted text-sm">Average APY</div>
                    </div>
                  </div>
                </div>

                {/* Property Yield Breakdown */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-fg">Yield by Property</h4>
                  {portfolio.properties.map((holding, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-surface bg-opacity-50 rounded-lg">
                      <div>
                        <div className="font-medium text-fg">{holding.property.address}</div>
                        <div className="text-muted text-sm">{holding.tokens} tokens</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-success">
                          {formatCurrency(holding.yield * holding.value)}/mo
                        </div>
                        <div className="text-muted text-sm">
                          {(holding.yield * 100).toFixed(1)}% APY
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
