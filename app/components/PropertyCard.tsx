'use client';

import Image from 'next/image';
import { MapPin, Calendar, Square, TrendingUp } from 'lucide-react';
import { Property, PropertyToken } from '@/lib/types';
import { formatCurrency, formatNumber, formatPercentage } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  token?: PropertyToken;
  variant?: 'listing' | 'lottery';
  onAction?: () => void;
  actionLabel?: string;
}

export function PropertyCard({ 
  property, 
  token, 
  variant = 'listing',
  onAction,
  actionLabel = 'View Details'
}: PropertyCardProps) {
  return (
    <div className="property-card">
      {/* Property Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={property.imageUrl}
          alt={property.address}
          fill
          className="object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="status-badge status-active">
            {property.status === 'available' ? 'Available' : 'Tokenized'}
          </span>
        </div>
        {variant === 'lottery' && (
          <div className="absolute top-4 right-4">
            <span className="lottery-badge">Lottery Active</span>
          </div>
        )}
      </div>

      {/* Property Details */}
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-fg mb-2 line-clamp-2">
            {property.address}
          </h3>
          <div className="flex items-center text-muted text-sm mb-2">
            <MapPin className="w-4 h-4 mr-1" />
            {property.location}
          </div>
        </div>

        {/* Property Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center text-sm">
            <Square className="w-4 h-4 mr-2 text-muted" />
            <span className="text-muted">Size:</span>
            <span className="ml-1 font-medium">{formatNumber(property.sqft)} sqft</span>
          </div>
          <div className="flex items-center text-sm">
            <Calendar className="w-4 h-4 mr-2 text-muted" />
            <span className="text-muted">Built:</span>
            <span className="ml-1 font-medium">{property.yearBuilt}</span>
          </div>
        </div>

        {/* Valuation */}
        <div className="mb-4">
          <div className="flex items-center justify-between">
            <span className="text-muted text-sm">Property Value</span>
            <span className="text-xl font-bold text-accent">
              {formatCurrency(property.valuation)}
            </span>
          </div>
        </div>

        {/* Token Information */}
        {token && (
          <div className="mb-4 p-3 bg-surface bg-opacity-50 rounded-lg">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-muted">Token Price</span>
                <div className="font-medium">{formatCurrency(token.pricePerToken)}</div>
              </div>
              <div>
                <span className="text-muted">Current Yield</span>
                <div className="font-medium text-success flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {formatPercentage(token.currentYield)}
                </div>
              </div>
              <div>
                <span className="text-muted">Available Tokens</span>
                <div className="font-medium">
                  {formatNumber(token.totalSupply - token.circulatingSupply)}
                </div>
              </div>
              <div>
                <span className="text-muted">Total Supply</span>
                <div className="font-medium">{formatNumber(token.totalSupply)}</div>
              </div>
            </div>
          </div>
        )}

        {/* Description */}
        <p className="text-muted text-sm mb-4 line-clamp-3">
          {property.description}
        </p>

        {/* Action Button */}
        {onAction && (
          <button
            onClick={onAction}
            className="w-full btn-primary"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
}
