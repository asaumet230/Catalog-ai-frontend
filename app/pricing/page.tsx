import React from 'react';
import Link from 'next/link';
import { PublicHeader, PricingCard, Footer } from '@/app/components';
import { Zap } from 'lucide-react';

const pricingPlans = [
  {
    name: 'Free',
    price: 0,
    description: 'Perfect for trying out CatalogAI',
    features: [
      '5 products per month',
      '10 images',
      'Basic AI descriptions',
      '1 PDF catalog',
      'Export to 1 platform',
      'Community support',
    ],
    cta: 'Start Free',
    ctaLink: '/register',
    variant: 'free' as const,
  },
  {
    name: 'Starter',
    price: 29,
    description: 'For small businesses and startups',
    features: [
      '100 products per month',
      '500 images',
      'Advanced AI descriptions + SEO',
      '10 PDF catalogs',
      'Export to all platforms',
      'Smart image matching',
      'Email support',
      'Remove CatalogAI branding',
    ],
    cta: 'Get Started',
    ctaLink: '/register',
    variant: 'starter' as const,
    popular: true,
  },
  {
    name: 'Pro',
    price: 99,
    description: 'For growing businesses',
    features: [
      '500 products per month',
      '2,500 images',
      'Premium AI descriptions + SEO',
      'Unlimited PDF catalogs',
      'Export to all platforms',
      'Advanced image matching',
      'Priority support',
      'Custom branding',
      '3 team members',
      'Analytics dashboard',
    ],
    cta: 'Go Pro',
    ctaLink: '/register',
    variant: 'pro' as const,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large organizations',
    features: [
      'Unlimited products',
      'Unlimited images',
      'Everything in Pro',
      'Dedicated account manager',
      'API access',
      'White label solution',
      'Unlimited team members',
      'Custom integrations',
      'SLA guarantee',
      'Training & onboarding',
    ],
    cta: 'Contact Sales',
    ctaLink: '/contact',
    variant: 'enterprise' as const,
  },
];

const faqs = [
  {
    question: 'Can I change plans later?',
    answer: 'Yes! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.',
  },
  {
    question: 'What happens if I exceed my monthly limit?',
    answer: 'You can either upgrade to a higher plan or wait until your limit resets at the beginning of the next billing cycle.',
  },
  {
    question: 'Do you offer refunds?',
    answer: 'We offer a 14-day money-back guarantee on all paid plans. If you\'re not satisfied, contact us for a full refund.',
  },
  {
    question: 'Which platforms do you support?',
    answer: 'We support Shopify, WooCommerce, BigCommerce, and Magento with optimized CSV export formats for each platform.',
  },
  {
    question: 'How does the AI image matching work?',
    answer: 'Our AI analyzes image content and automatically matches them to products based on visual similarity, product names, and SKUs.',
  },
  {
    question: 'Is there a setup fee?',
    answer: 'No setup fees. You only pay the monthly subscription price for your chosen plan.',
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen gradient-dark">
      <PublicHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-32">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Choose the plan that fits your business needs. All plans include access to our AI-powered catalog generation.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-20">
          {pricingPlans.map((plan) => (
            <PricingCard
              key={plan.name}
              name={plan.name}
              price={plan.price}
              period={plan.period}
              description={plan.description}
              features={plan.features}
              cta={plan.cta}
              ctaLink={plan.ctaLink}
              variant={plan.variant}
              popular={plan.popular}
            />
          ))}
        </div>

        {/* Features Comparison */}
        <div className="card-base p-8 mb-20">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="w-8 h-8 text-cyan-400" />
            <h2 className="text-3xl font-bold text-white">All plans include</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-white font-semibold mb-2">AI-Powered Content</h3>
              <p className="text-slate-400 text-sm">
                Generate SEO-optimized descriptions, features, and specs from product names and brands.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-2">Smart Image Matching</h3>
              <p className="text-slate-400 text-sm">
                Automatically match product images with 95%+ accuracy using advanced AI.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-2">Beautiful PDF Catalogs</h3>
              <p className="text-slate-400 text-sm">
                Create interactive PDFs with QR codes and clickable links for marketing.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <div key={index} className="glassmorphism rounded-xl p-6">
                <h3 className="text-white font-semibold mb-3">{faq.question}</h3>
                <p className="text-slate-400 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to transform your product catalogs?
          </h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Start free with 5 products per month. No credit card required. Upgrade anytime.
          </p>
          <Link
            href="/register"
            className="btn-primary px-8 py-4"
          >
            <Zap className="w-5 h-5" />
            Start Free Now
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
