import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function sanitizeFilename(filename: string): string {
  return filename.replace(/[^a-z0-9.-]/gi, '_').toLowerCase();
}

export function calculatePrice(basePrice: number, markup: number): number {
  return Number((basePrice * (1 + markup / 100)).toFixed(2));
}

export function generateSKU(productName: string, index: number): string {
  const prefix = productName
    .split(' ')
    .slice(0, 3)
    .map(w => w[0])
    .join('')
    .toUpperCase();
  return `${prefix}-${String(index).padStart(4, '0')}`;
}

export function validateCSV(file: File): boolean {
  const validTypes = [
    'text/csv',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ];
  return validTypes.includes(file.type) || file.name.endsWith('.csv');
}
