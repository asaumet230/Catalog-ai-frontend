import { useEffect } from 'react';
import { Loader2, CheckCircle, XCircle, Sparkles } from 'lucide-react';
import type { JobStatus } from '@/app/services';

interface ProcessingStepProps {
  jobId: string | null;
  jobStatus: JobStatus | null;
  isPolling: boolean;
  error: string | null;
  onComplete: (catalogId: string) => void;
}

export function ProcessingStep({
  jobId,
  jobStatus,
  isPolling,
  error,
  onComplete,
}: ProcessingStepProps) {
  // Auto-navigate when completed
  useEffect(() => {
    if (jobStatus?.job.status === 'completed' && jobStatus.job.result?.catalogId) {
      setTimeout(() => {
        onComplete(jobStatus.job.result!.catalogId);
      }, 2000);
    }
  }, [jobStatus, onComplete]);

  const progress = jobStatus?.job.progress || 0;
  const status = jobStatus?.job.status || 'queued';
  const processedProducts = jobStatus?.job.processedProducts || 0;
  const totalProducts = jobStatus?.job.totalProducts || 0;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8 space-y-8">
        {/* Status Icon */}
        <div className="flex justify-center">
          {status === 'completed' ? (
            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-400" />
            </div>
          ) : status === 'failed' ? (
            <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center">
              <XCircle className="w-12 h-12 text-red-400" />
            </div>
          ) : (
            <div className="w-20 h-20 rounded-full bg-cyan-500/20 flex items-center justify-center">
              <Loader2 className="w-12 h-12 text-cyan-400 animate-spin" />
            </div>
          )}
        </div>

        {/* Status Title */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-white">
            {status === 'completed'
              ? 'Catalog Generated Successfully!'
              : status === 'failed'
              ? 'Generation Failed'
              : status === 'processing'
              ? 'Generating Your Catalog...'
              : 'Preparing...'}
          </h2>
          <p className="text-slate-400">
            {status === 'completed'
              ? 'Your AI-powered catalog is ready'
              : status === 'failed'
              ? error || jobStatus?.job.error || 'An error occurred during generation'
              : status === 'processing'
              ? `Processing ${processedProducts} of ${totalProducts} products`
              : 'Job queued for processing'}
          </p>
        </div>

        {/* Progress Bar */}
        {status !== 'failed' && (
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Progress</span>
              <span className="text-cyan-400 font-semibold">{progress}%</span>
            </div>
            <div className="w-full bg-slate-700/50 rounded-full h-3 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Job Details */}
        {jobId && (
          <div className="bg-slate-900/50 rounded-xl p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Job ID</span>
              <span className="text-white font-mono text-xs">{jobId}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Status</span>
              <span className="text-white capitalize">{status}</span>
            </div>
            {totalProducts > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Products</span>
                <span className="text-white">
                  {processedProducts} / {totalProducts}
                </span>
              </div>
            )}
          </div>
        )}

        {/* AI Processing Animation */}
        {status === 'processing' && (
          <div className="flex items-center justify-center gap-2 text-sm text-slate-400">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>AI is crafting SEO-optimized descriptions...</span>
            <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
          </div>
        )}

        {/* Completion Message */}
        {status === 'completed' && (
          <div className="text-center text-sm text-slate-400">
            Redirecting to your catalog...
          </div>
        )}

        {/* Error Actions */}
        {status === 'failed' && (
          <div className="flex justify-center">
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-medium transition-colors"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
