'use client';

import React, { useRef } from 'react';
import { LucideIcon } from 'lucide-react';

interface FileUploadZoneProps {
  label: string;
  description: string;
  accept: string;
  multiple?: boolean;
  icon: LucideIcon;
  file?: File | FileList | null;
  onChange: (files: FileList | null) => void;
}

export function FileUploadZone({
  label,
  description,
  accept,
  multiple = false,
  icon: Icon,
  file,
  onChange,
}: FileUploadZoneProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    fileRef.current?.click();
  };

  const getFileDisplay = () => {
    if (!file) return null;

    if (file instanceof FileList) {
      return (
        <div>
          <p className="text-white font-semibold">{file.length} file(s) selected</p>
          <p className="text-emerald-400 text-sm mt-1">✓ Files uploaded</p>
        </div>
      );
    }

    return (
      <div>
        <p className="text-white font-semibold">{file.name}</p>
        <p className="text-emerald-400 text-sm mt-1">✓ File uploaded</p>
      </div>
    );
  };

  return (
    <div>
      <label className="block text-white font-semibold mb-3">{label}</label>
      <div
        onClick={handleClick}
        className="border-2 border-dashed border-slate-600 rounded-2xl p-12 text-center cursor-pointer hover:border-cyan-500 hover:bg-white/5 transition-all"
      >
        <input
          ref={fileRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => onChange(e.target.files)}
        />
        <Icon className="w-12 h-12 text-slate-400 mx-auto mb-4" />
        {file ? (
          getFileDisplay()
        ) : (
          <div>
            <p className="text-white font-semibold mb-2">Click to upload {label.toLowerCase()}</p>
            <p className="text-slate-400 text-sm">{description}</p>
          </div>
        )}
      </div>
    </div>
  );
}
