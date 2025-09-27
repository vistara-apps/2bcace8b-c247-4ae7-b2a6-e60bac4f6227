'use client';

import { useTheme } from '../components/ThemeProvider';
import { AppShell } from '../components/AppShell';
import { PropertyCard } from '../components/PropertyCard';
import { LotteryCard } from '../components/LotteryCard';
import { MOCK_PROPERTIES, MOCK_LOTTERIES } from '@/lib/constants';

const themes = [
  { key: 'default', name: 'Finance (Default)', description: 'Professional Wall Street meets crypto' },
  { key: 'celo', name: 'CELO', description: 'Black background with yellow accents' },
  { key: 'solana', name: 'Solana', description: 'Dark purple with magenta accents' },
  { key: 'base', name: 'Base', description: 'Dark blue with Base blue accents' },
  { key: 'coinbase', name: 'Coinbase', description: 'Dark navy with Coinbase blue' },
];

export default function ThemePreviewPage() {
  const { theme, setTheme } = useTheme();

  return (
    <AppShell variant="compact">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-fg mb-2">Theme Preview</h1>
          <p className="text-muted">
            Preview different blockchain themes for Fractional Futures
          </p>
        </div>

        {/* Theme Selector */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold text-fg mb-4">Select Theme</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {themes.map((themeOption) => (
              <button
                key={themeOption.key}
                onClick={() => setTheme(themeOption.key as any)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                  theme === themeOption.key
                    ? 'border-accent bg-accent bg-opacity-10'
                    : 'border-border hover:border-accent hover:border-opacity-50'
                }`}
              >
                <div className="font-medium text-fg">{themeOption.name}</div>
                <div className="text-muted text-sm mt-1">{themeOption.description}</div>
                {theme === themeOption.key && (
                  <div className="text-accent text-sm mt-2 font-medium">✓ Active</div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Component Previews */}
        <div className="space-y-8">
          {/* Buttons and UI Elements */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-fg mb-4">UI Elements</h3>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-4">
                <button className="btn-primary">Primary Button</button>
                <button className="btn-secondary">Secondary Button</button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="metric-card">
                  <div className="text-2xl font-bold text-fg">$2.5M</div>
                  <div className="text-muted text-sm">Total Value</div>
                </div>
                <div className="metric-card">
                  <div className="text-2xl font-bold text-success">+12.5%</div>
                  <div className="text-muted text-sm">Monthly Yield</div>
                </div>
                <div className="metric-card">
                  <div className="text-2xl font-bold text-accent">150</div>
                  <div className="text-muted text-sm">Total Tokens</div>
                </div>
              </div>

              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Search properties..."
                  className="input-field w-full"
                />
                <div className="flex space-x-2">
                  <span className="status-badge status-active">Active</span>
                  <span className="status-badge status-pending">Pending</span>
                  <span className="status-badge status-ended">Ended</span>
                  <span className="lottery-badge">Lottery</span>
                </div>
              </div>
            </div>
          </div>

          {/* Property Card Preview */}
          <div>
            <h3 className="text-lg font-semibold text-fg mb-4">Property Card</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <PropertyCard
                property={MOCK_PROPERTIES[0]}
                token={{
                  tokenId: 'preview-token',
                  propertyId: MOCK_PROPERTIES[0].propertyId,
                  totalSupply: 1000,
                  circulatingSupply: 650,
                  tokenType: 'ERC20',
                  pricePerToken: 2500,
                  currentYield: 0.08,
                }}
                actionLabel="Preview Action"
                onAction={() => console.log('Preview action')}
              />
            </div>
          </div>

          {/* Lottery Card Preview */}
          <div>
            <h3 className="text-lg font-semibold text-fg mb-4">Lottery Card</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <LotteryCard
                lottery={MOCK_LOTTERIES[0]}
                property={MOCK_PROPERTIES[0]}
                onEnter={(id, tickets) => console.log(`Preview: Enter lottery ${id} with ${tickets} tickets`)}
              />
            </div>
          </div>

          {/* Color Palette */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-fg mb-4">Color Palette</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <div className="w-full h-16 bg-bg rounded-lg border border-border"></div>
                <div className="text-sm text-muted">Background</div>
              </div>
              <div className="space-y-2">
                <div className="w-full h-16 bg-surface rounded-lg border border-border"></div>
                <div className="text-sm text-muted">Surface</div>
              </div>
              <div className="space-y-2">
                <div className="w-full h-16 bg-accent rounded-lg"></div>
                <div className="text-sm text-muted">Accent</div>
              </div>
              <div className="space-y-2">
                <div className="w-full h-16 bg-success rounded-lg"></div>
                <div className="text-sm text-muted">Success</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
