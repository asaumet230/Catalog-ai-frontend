'use client';

import { useState, useRef, DragEvent, ChangeEvent } from 'react';
import { Upload, FileSpreadsheet, X, CheckCircle, AlertCircle } from 'lucide-react';

interface ExcelUploadZoneProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
  platformName: string;
  isValidating?: boolean;
  validationError?: string | null;
  validationSuccess?: boolean;
}

export function ExcelUploadZone({
  file,
  onFileChange,
  platformName,
  isValidating = false,
  validationError = null,
  validationSuccess = false,
}: ExcelUploadZoneProps) {
  
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && isValidFileType(droppedFile)) {
      onFileChange(droppedFile);
    }
  };

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && isValidFileType(selectedFile)) {
      onFileChange(selectedFile);
    }
  };

  const isValidFileType = (file: File): boolean => {
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'text/csv',
    ];
    const validExtensions = ['.xlsx', '.xls', '.csv'];

    return (
      validTypes.includes(file.type) ||
      validExtensions.some(ext => file.name.toLowerCase().endsWith(ext))
    );
  };

  const handleRemoveFile = () => {
    onFileChange(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="space-y-4">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !file && inputRef.current?.click()}
        className={`
          relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer
          ${isDragging
            ? 'border-cyan-500 bg-cyan-500/10'
            : file
              ? validationError
                ? 'border-red-500/50 bg-red-500/5'
                : validationSuccess
                  ? 'border-emerald-500/50 bg-emerald-500/5'
                  : 'border-white/20 bg-white/5'
              : 'border-white/20 bg-white/5 hover:border-cyan-500/50 hover:bg-white/10'
          }
        `}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleFileSelect}
          className="hidden"
        />

        {!file ? (
          <>
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center">
              <Upload className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Upload your {platformName} template
            </h3>
            <p className="text-slate-400 text-sm mb-4">
              Drag and drop your Excel file here, or click to browse
            </p>
            <p className="text-slate-500 text-xs">
              Supported formats: .xlsx, .xls, .csv
            </p>
          </>
        ) : (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`
                w-12 h-12 rounded-lg flex items-center justify-center
                ${validationError
                  ? 'bg-red-500/20'
                  : validationSuccess
                    ? 'bg-emerald-500/20'
                    : 'bg-cyan-500/20'
                }
              `}>
                <FileSpreadsheet className={`
                  w-6 h-6
                  ${validationError
                    ? 'text-red-400'
                    : validationSuccess
                      ? 'text-emerald-400'
                      : 'text-cyan-400'
                  }
                `} />
              </div>
              <div className="text-left">
                <p className="text-white font-medium truncate max-w-[200px] sm:max-w-[300px]">
                  {file.name}
                </p>
                <p className="text-slate-400 text-sm">
                  {formatFileSize(file.size)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {isValidating && (
                <div className="w-5 h-5 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
              )}
              {validationSuccess && !isValidating && (
                <CheckCircle className="w-5 h-5 text-emerald-400" />
              )}
              {validationError && !isValidating && (
                <AlertCircle className="w-5 h-5 text-red-400" />
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveFile();
                }}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5 text-slate-400 hover:text-white" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Validation message */}
      {validationError && (
        <div className="flex items-start gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <p className="text-red-400 text-sm">{validationError}</p>
        </div>
      )}

      {validationSuccess && !validationError && (
        <div className="flex items-start gap-2 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
          <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
          <p className="text-emerald-400 text-sm">File validated successfully! Ready to process.</p>
        </div>
      )}
    </div>
  );
}
