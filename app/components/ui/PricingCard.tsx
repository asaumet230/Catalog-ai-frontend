import React from 'react';
import Link from 'next/link';
import { Check, Sparkles } from 'lucide-react';
import { Button } from './Button';

interface PricingCardProps {
  name: string;
  price: string | number;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  ctaLink: string;
  popular?: boolean;
  variant?: 'free' | 'starter' | 'pro' | 'enterprise';
}

const variantStyles = {
  free: 'border-white/10',
  starter: 'border-cyan-500/90 ring-2 ring-cyan-500/60',
  pro: 'border-orange-500/90 ring-2 ring-orange-500/60',
  enterprise: 'border-purple-500/70 ring-2 ring-purple-500/30',
};

export function PricingCard({
  name,
  price,
  period = '/month',
  description,
  features,
  cta,
  ctaLink,
  popular = false,
  variant = 'free',
}: PricingCardProps) {
  return (
    <div
      className={`relative card-hover border ${variantStyles[variant]} p-8 flex flex-col h-full`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <div className="gradient-cyan text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
            <Sparkles className="w-4 h-4" />
            Most Popular
          </div>
        </div>
      )}

      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>
        <p className="text-slate-400 text-sm mb-4">{description}</p>

        <div className="flex items-baseline justify-center gap-1">
          {typeof price === 'number' ? (
            <>
              <span className="text-5xl font-bold text-white">${price}</span>
              <span className="text-slate-400">{period}</span>
            </>
          ) : (
            <span className="text-4xl font-bold text-white">{price}</span>
          )}
        </div>
      </div>

      <ul className="space-y-4 mb-8 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
            <span className="text-slate-300 text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <Link href={ctaLink} className="mt-auto">
        <Button
          variant={variant === 'starter' ? 'gradient-cyan' : variant === 'pro' ? 'gradient-orange' : 'secondary'}
          className="w-full"
        >
          {cta}
        </Button>
      </Link>
    </div>
  );
}
