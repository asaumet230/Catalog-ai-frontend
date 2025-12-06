import { ImagePlus, Sparkles, FileText } from 'lucide-react';

import {
  FeatureCard,
  PublicHeader,
  Hero,
  PlatformBadges,
  Footer,
} from '@/app/components';

export default function HomePage() {
  return (
    <div className="min-h-screen gradient-dark">
      <PublicHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-32">
        <Hero />

        <div id="features" className="grid md:grid-cols-3 gap-6 mt-20">
          <FeatureCard
            icon={ImagePlus}
            title="Smart Image Matching"
            description="AI analyzes and matches images to products with 95%+ accuracy. Review and adjust before export."
            gradient="from-cyan-500 to-blue-500"
          />
          <FeatureCard
            icon={Sparkles}
            title="AI Content Generation"
            description="Generate SEO-optimized descriptions, features, and specs from just product names and brands."
            gradient="from-emerald-500 to-teal-500"
          />
          <FeatureCard
            icon={FileText}
            title="Beautiful PDF Catalogs"
            description="Generate interactive, shareable PDF catalogs with QR codes and clickable links for marketing."
            gradient="from-orange-500 to-red-500"
          />
        </div>

        <PlatformBadges />
      </div>

      <Footer />
    </div>
  )
}
