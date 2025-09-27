'use client';

import { useState } from 'react';
import { Clock, Users, Trophy, Ticket } from 'lucide-react';
import { Lottery, Property } from '@/lib/types';
import { formatCurrency, calculateTimeRemaining, calculateLotteryProgress } from '@/lib/utils';

interface LotteryCardProps {
  lottery: Lottery;
  property: Property;
  onEnter?: (lotteryId: string, tickets: number) => void;
}

export function LotteryCard({ lottery, property, onEnter }: LotteryCardProps) {
  const [ticketCount, setTicketCount] = useState(1);
  const [isEntering, setIsEntering] = useState(false);

  const timeRemaining = calculateTimeRemaining(lottery.endDate);
  const progress = calculateLotteryProgress(lottery.soldTickets, lottery.totalTickets);
  const isActive = lottery.status === 'active' && timeRemaining !== 'Ended';

  const handleEnterLottery = async () => {
    if (!onEnter || !isActive) return;
    
    setIsEntering(true);
    try {
      await onEnter(lottery.lotteryId, ticketCount);
    } catch (error) {
      console.error('Failed to enter lottery:', error);
    } finally {
      setIsEntering(false);
    }
  };

  return (
    <div className="glass-card p-6 hover:shadow-card transition-all duration-300">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-fg mb-1">
            {property.address}
          </h3>
          <p className="text-muted text-sm">{property.location}</p>
        </div>
        <span className={`status-badge ${lottery.status === 'active' ? 'status-active' : 'status-ended'}`}>
          {lottery.status === 'active' ? 'Active' : 'Ended'}
        </span>
      </div>

      {/* Lottery Stats */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2">
          <Ticket className="w-4 h-4 text-accent" />
          <div>
            <div className="text-sm text-muted">Ticket Price</div>
            <div className="font-semibold">{formatCurrency(lottery.ticketPrice)}</div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Trophy className="w-4 h-4 text-accent" />
          <div>
            <div className="text-sm text-muted">Prize Tokens</div>
            <div className="font-semibold">{lottery.prizeTokens}</div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Users className="w-4 h-4 text-accent" />
          <div>
            <div className="text-sm text-muted">Tickets Sold</div>
            <div className="font-semibold">{lottery.soldTickets}/{lottery.totalTickets}</div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-accent" />
          <div>
            <div className="text-sm text-muted">Time Left</div>
            <div className="font-semibold">{timeRemaining}</div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-muted mb-2">
          <span>Progress</span>
          <span>{progress.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-surface rounded-full h-2">
          <div 
            className="bg-accent h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Entry Section */}
      {isActive && onEnter && (
        <div className="border-t border-border pt-4">
          <div className="flex items-center space-x-3 mb-3">
            <label className="text-sm font-medium text-fg">Tickets:</label>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-fg hover:bg-opacity-80"
              >
                -
              </button>
              <span className="w-12 text-center font-medium">{ticketCount}</span>
              <button
                onClick={() => setTicketCount(ticketCount + 1)}
                className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-fg hover:bg-opacity-80"
              >
                +
              </button>
            </div>
          </div>
          
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted">Total Cost:</span>
            <span className="font-semibold text-accent">
              {formatCurrency(lottery.ticketPrice * ticketCount)}
            </span>
          </div>

          <button
            onClick={handleEnterLottery}
            disabled={isEntering}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isEntering ? 'Entering...' : 'Enter Lottery'}
          </button>
        </div>
      )}

      {!isActive && (
        <div className="border-t border-border pt-4">
          <div className="text-center text-muted">
            {lottery.status === 'ended' ? 'Lottery has ended' : 'Lottery not active'}
          </div>
        </div>
      )}
    </div>
  );
}
