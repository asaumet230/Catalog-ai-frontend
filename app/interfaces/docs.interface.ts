export interface ValidationRule {
  id: string;
  rule: string;
  type: 'error' | 'warning';
  applies: 'woocommerce' | 'shopify' | 'both';
  description: string;
  example: string;
  solution: string;
}

export interface ColumnSpec {
  name: string;
  required: boolean;
  type: 'string' | 'number' | 'date' | 'boolean';
  description: string;
  example: string;
  aiGenerated?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'validation' | 'processing' | 'export';
}

export interface QuickStartStep {
  number: number;
  title: string;
  description: string;
  icon: string;
  duration?: string;
}

export interface TroubleshootingItem {
  id: string;
  problem: string;
  solution: string;
  category: 'upload' | 'validation' | 'processing' | 'export';
}

export interface PlatformSpec {
  id: 'woocommerce' | 'shopify';
  name: string;
  description: string;
  requiredColumns: string[];
  totalColumns: number;
  supportedTypes: string[];
  templateUrl: string;
}
