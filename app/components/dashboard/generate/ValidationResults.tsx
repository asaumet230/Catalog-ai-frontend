'use client';

import { AlertCircle, AlertTriangle, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export interface ValidationError {
  type: 'critical' | 'row';
  row?: number;
  field?: string;
  message: string;
}

export interface ValidationWarning {
  row: number;
  field: string;
  message: string;
}

interface ValidationResultsProps {
  errors: ValidationError[];
  warnings: ValidationWarning[];
}

export function ValidationResults({ errors, warnings }: ValidationResultsProps) {
  const [showAllErrors, setShowAllErrors] = useState(false);
  const [showAllWarnings, setShowAllWarnings] = useState(false);

  const criticalErrors = errors.filter(e => e.type === 'critical');
  const rowErrors = errors.filter(e => e.type === 'row');

  const displayedRowErrors = showAllErrors ? rowErrors : rowErrors.slice(0, 5);
  const displayedWarnings = showAllWarnings ? warnings : warnings.slice(0, 5);

  if (errors.length === 0 && warnings.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {/* Critical Errors */}
      {criticalErrors.length > 0 && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="w-5 h-5 text-red-400" />
            <h4 className="text-red-400 font-semibold">
              Critical Errors ({criticalErrors.length})
            </h4>
          </div>
          <ul className="space-y-2">
            {criticalErrors.map((error, idx) => (
              <li key={idx} className="text-sm text-red-300 flex items-start gap-2">
                <span className="text-red-500 mt-0.5">•</span>
                {error.message}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Row Errors */}
      {rowErrors.length > 0 && (
        <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="w-5 h-5 text-orange-400" />
            <h4 className="text-orange-400 font-semibold">
              Row Errors ({rowErrors.length})
            </h4>
          </div>
          <ul className="space-y-2">
            {displayedRowErrors.map((error, idx) => (
              <li key={idx} className="text-sm text-orange-300 flex items-start gap-2">
                <span className="text-orange-500 mt-0.5">•</span>
                <span>
                  {error.row && <span className="font-medium">Row {error.row}: </span>}
                  {error.message}
                </span>
              </li>
            ))}
          </ul>
          {rowErrors.length > 5 && (
            <button
              onClick={() => setShowAllErrors(!showAllErrors)}
              className="mt-3 text-sm text-orange-400 hover:text-orange-300 flex items-center gap-1"
            >
              {showAllErrors ? (
                <>
                  Show less <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  Show all {rowErrors.length} errors <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      )}

      {/* Warnings */}
      {warnings.length > 0 && errors.length === 0 && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-yellow-400" />
            <h4 className="text-yellow-400 font-semibold">
              Warnings ({warnings.length})
            </h4>
          </div>
          <ul className="space-y-2">
            {displayedWarnings.map((warning, idx) => (
              <li key={idx} className="text-sm text-yellow-300 flex items-start gap-2">
                <span className="text-yellow-500 mt-0.5">•</span>
                <span>
                  <span className="font-medium">Row {warning.row}: </span>
                  {warning.message}
                </span>
              </li>
            ))}
          </ul>
          {warnings.length > 5 && (
            <button
              onClick={() => setShowAllWarnings(!showAllWarnings)}
              className="mt-3 text-sm text-yellow-400 hover:text-yellow-300 flex items-center gap-1"
            >
              {showAllWarnings ? (
                <>
                  Show less <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  Show all {warnings.length} warnings <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      )}

      {/* Success with warnings */}
      {errors.length === 0 && warnings.length > 0 && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-400" />
            <p className="text-emerald-400 text-sm">
              File is valid with {warnings.length} warning{warnings.length !== 1 ? 's' : ''}. You can proceed.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
