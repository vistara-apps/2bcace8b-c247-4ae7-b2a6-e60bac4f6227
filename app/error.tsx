'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="w-16 h-16 bg-error bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-error text-2xl">⚠️</span>
        </div>
        <h2 className="text-2xl font-bold text-fg mb-4">Something went wrong!</h2>
        <p className="text-muted mb-6">
          We encountered an error while loading Fractional Futures. Please try again.
        </p>
        <div className="space-y-3">
          <button
            onClick={reset}
            className="btn-primary w-full"
          >
            Try Again
          </button>
          <button
            onClick={() => window.location.href = '/'}
            className="btn-secondary w-full"
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
}
