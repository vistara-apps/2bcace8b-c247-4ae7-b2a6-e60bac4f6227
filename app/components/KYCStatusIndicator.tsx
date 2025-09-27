'use client';

import { CheckCircle, Clock, XCircle, AlertTriangle } from 'lucide-react';
import { User } from '@/lib/types';
import { KYC_STATUS_LABELS } from '@/lib/constants';

interface KYCStatusIndicatorProps {
  user: User;
  variant?: 'pending' | 'approved' | 'rejected';
  onStartKYC?: () => void;
}

export function KYCStatusIndicator({ user, onStartKYC }: KYCStatusIndicatorProps) {
  const getStatusIcon = () => {
    switch (user.kycStatus) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-success" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-warning" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-error" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-muted" />;
    }
  };

  const getStatusColor = () => {
    switch (user.kycStatus) {
      case 'approved':
        return 'status-active';
      case 'pending':
        return 'status-pending';
      case 'rejected':
        return 'status-badge bg-error bg-opacity-20 text-error border border-error border-opacity-30';
      default:
        return 'status-badge bg-muted bg-opacity-20 text-muted border border-muted border-opacity-30';
    }
  };

  const getMessage = () => {
    switch (user.kycStatus) {
      case 'approved':
        return 'Your identity has been verified. You can participate in all platform features.';
      case 'pending':
        return 'Your identity verification is being processed. This usually takes 1-2 business days.';
      case 'rejected':
        return 'Identity verification failed. Please contact support or try again with different documents.';
      default:
        return 'Complete identity verification to participate in lotteries and token purchases.';
    }
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          {getStatusIcon()}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-lg font-semibold text-fg">Identity Verification</h3>
            <span className={`status-badge ${getStatusColor()}`}>
              {KYC_STATUS_LABELS[user.kycStatus]}
            </span>
          </div>
          
          <p className="text-muted text-sm mb-4">
            {getMessage()}
          </p>

          {user.kycStatus === 'rejected' && onStartKYC && (
            <button
              onClick={onStartKYC}
              className="btn-primary"
            >
              Retry Verification
            </button>
          )}

          {!user.kycStatus && onStartKYC && (
            <button
              onClick={onStartKYC}
              className="btn-primary"
            >
              Start Verification
            </button>
          )}

          {user.kycStatus === 'pending' && (
            <div className="flex items-center space-x-2 text-warning">
              <Clock className="w-4 h-4" />
              <span className="text-sm">Verification in progress...</span>
            </div>
          )}

          {user.kycStatus === 'approved' && (
            <div className="flex items-center space-x-2 text-success">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm">Verified and ready to invest</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
