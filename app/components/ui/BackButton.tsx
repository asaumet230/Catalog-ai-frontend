'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Button } from './Button';

interface BackButtonProps {
  label?: string;
  className?: string;
}

export function BackButton({ label = 'Back', className = '' }: BackButtonProps) {
  const router = useRouter();

  return (
    <Button
      type="button"
      variant="secondary"
      className={`gap-2 ${className}`}
      onClick={() => router.back()}
    >
      <ArrowLeft className="w-4 h-4" />
      {label}
    </Button>
  );
}
