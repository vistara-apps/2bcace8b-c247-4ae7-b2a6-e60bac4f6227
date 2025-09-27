'use client';

import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { PropertyCard } from '../components/PropertyCard';
import { Search, Filter, SortAsc } from 'lucide-react';
import { MOCK_PROPERTIES, PROPERTY_TYPES } from '@/lib/constants';
import { Property } from '@/lib/types';

export default function MarketplacePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'valuation' | 'yield' | 'location'>('valuation');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProperties = MOCK_PROPERTIES.filter((property) => {
    const matchesSearch = property.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || property.propertyType === selectedType;
    return matchesSearch && matchesType;
  });

  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (sortBy) {
      case 'valuation':
        return b.valuation - a.valuation;
      case 'location':
        return a.location.localeCompare(b.location);
      default:
        return 0;
    }
  });

  const handlePropertyAction = (propertyId: string) => {
    console.log(`View property details: ${propertyId}`);
  };

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-fg mb-2">Property Marketplace</h1>
          <p className="text-muted">
            Discover and invest in tokenized real estate properties
          </p>
        </div>

        {/* Search and Filters */}
        <div className="glass-card p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted w-5 h-5" />
              <input
                type="text"
                placeholder="Search properties by location or address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10 w-full"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary flex items-center space-x-2"
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </button>

            {/* Sort */}
            <div className="flex items-center space-x-2">
              <SortAsc className="w-4 h-4 text-muted" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="input-field"
              >
                <option value="valuation">Sort by Value</option>
                <option value="yield">Sort by Yield</option>
                <option value="location">Sort by Location</option>
              </select>
            </div>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-border">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-fg mb-2">
                    Property Type
                  </label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="input-field w-full"
                  >
                    <option value="all">All Types</option>
                    {PROPERTY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-fg mb-2">
                    Min Value
                  </label>
                  <input
                    type="number"
                    placeholder="$0"
                    className="input-field w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-fg mb-2">
                    Max Value
                  </label>
                  <input
                    type="number"
                    placeholder="No limit"
                    className="input-field w-full"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-fg">
              {sortedProperties.length} Properties Available
            </h2>
            <div className="text-muted text-sm">
              Showing {sortedProperties.length} of {MOCK_PROPERTIES.length} properties
            </div>
          </div>

          {sortedProperties.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted" />
              </div>
              <h3 className="text-lg font-medium text-fg mb-2">No properties found</h3>
              <p className="text-muted">Try adjusting your search criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProperties.map((property) => (
                <PropertyCard
                  key={property.propertyId}
                  property={property}
                  token={{
                    tokenId: `token-${property.propertyId}`,
                    propertyId: property.propertyId,
                    totalSupply: 1000,
                    circulatingSupply: Math.floor(Math.random() * 800) + 100,
                    tokenType: 'ERC20',
                    pricePerToken: property.valuation / 1000,
                    currentYield: 0.06 + Math.random() * 0.04,
                  }}
                  actionLabel="Buy Tokens"
                  onAction={() => handlePropertyAction(property.propertyId)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
