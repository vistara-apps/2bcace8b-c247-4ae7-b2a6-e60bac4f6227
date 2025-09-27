export interface User {
  userId: string;
  walletAddress: string;
  kycStatus: 'pending' | 'approved' | 'rejected';
  role: 'investor' | 'admin';
}

export interface Property {
  propertyId: string;
  address: string;
  valuation: number;
  description: string;
  status: 'available' | 'tokenized' | 'sold';
  imageUrl: string;
  location: string;
  propertyType: string;
  yearBuilt: number;
  sqft: number;
}

export interface PropertyToken {
  tokenId: string;
  propertyId: string;
  totalSupply: number;
  circulatingSupply: number;
  tokenType: 'ERC20' | 'ERC721';
  pricePerToken: number;
  currentYield: number;
}

export interface Lottery {
  lotteryId: string;
  propertyId: string;
  ticketPrice: number;
  startDate: string;
  endDate: string;
  status: 'active' | 'ended' | 'pending';
  winningTokenId?: string;
  totalTickets: number;
  soldTickets: number;
  prizeTokens: number;
}

export interface Transaction {
  transactionId: string;
  userId: string;
  type: 'lottery_entry' | 'token_purchase' | 'token_sale' | 'yield_distribution';
  amount: number;
  timestamp: string;
  status: 'pending' | 'completed' | 'failed';
  txHash?: string;
}

export interface UserPortfolio {
  totalValue: number;
  totalTokens: number;
  monthlyYield: number;
  properties: Array<{
    property: Property;
    tokens: number;
    value: number;
    yield: number;
  }>;
}
