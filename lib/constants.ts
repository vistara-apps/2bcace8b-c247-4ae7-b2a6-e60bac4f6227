export const LOTTERY_STATUS_COLORS = {
  active: 'status-active',
  ended: 'status-ended',
  pending: 'status-pending',
} as const;

export const PROPERTY_TYPES = [
  'Residential',
  'Commercial',
  'Industrial',
  'Mixed-Use',
] as const;

export const KYC_STATUS_LABELS = {
  pending: 'Verification Pending',
  approved: 'Verified',
  rejected: 'Verification Failed',
} as const;

export const TRANSACTION_TYPES = {
  lottery_entry: 'Lottery Entry',
  token_purchase: 'Token Purchase',
  token_sale: 'Token Sale',
  yield_distribution: 'Yield Distribution',
} as const;

export const MOCK_PROPERTIES: Property[] = [
  {
    propertyId: '1',
    address: '123 Luxury Ave, Manhattan, NY',
    valuation: 2500000,
    description: 'Premium luxury apartment building in the heart of Manhattan with 24/7 concierge and rooftop amenities.',
    status: 'available',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
    location: 'Manhattan, NY',
    propertyType: 'Residential',
    yearBuilt: 2018,
    sqft: 15000,
  },
  {
    propertyId: '2',
    address: '456 Tech Plaza, San Francisco, CA',
    valuation: 5000000,
    description: 'Modern commercial office space in the heart of Silicon Valley, fully leased to tech companies.',
    status: 'tokenized',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    location: 'San Francisco, CA',
    propertyType: 'Commercial',
    yearBuilt: 2020,
    sqft: 25000,
  },
  {
    propertyId: '3',
    address: '789 Beachfront Dr, Miami, FL',
    valuation: 3200000,
    description: 'Stunning beachfront condominium complex with ocean views and resort-style amenities.',
    status: 'available',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
    location: 'Miami, FL',
    propertyType: 'Residential',
    yearBuilt: 2019,
    sqft: 18000,
  },
];

export const MOCK_LOTTERIES: Lottery[] = [
  {
    lotteryId: '1',
    propertyId: '1',
    ticketPrice: 100,
    startDate: '2024-01-15T00:00:00Z',
    endDate: '2024-02-15T23:59:59Z',
    status: 'active',
    totalTickets: 1000,
    soldTickets: 750,
    prizeTokens: 100,
  },
  {
    lotteryId: '2',
    propertyId: '3',
    ticketPrice: 150,
    startDate: '2024-01-20T00:00:00Z',
    endDate: '2024-02-20T23:59:59Z',
    status: 'active',
    totalTickets: 800,
    soldTickets: 320,
    prizeTokens: 75,
  },
];
