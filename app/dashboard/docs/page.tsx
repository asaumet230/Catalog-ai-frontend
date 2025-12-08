import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import {
  Zap,
  Layers,
  CheckSquare,
  FileSpreadsheet,
  Sparkles,
  HelpCircle,
  Lightbulb
} from 'lucide-react';

import {
  DocsSection,
  DocsSidebar,
  InfoBox,
  QuickStartCard,
  PlatformTabs,
  ValidationTable,
  CodeBlock,
  TroubleshootingAccordion
} from '@/app/components/dashboard/docs';

import {
  quickStartSteps,
  platformSpecs,
  wooCommerceColumns,
  shopifyColumns,
  validationRules,
  faqItems
} from '@/app/constants/docs.constants';

export default async function DocsPage() {
  const session = await auth();

  if (!session) {
    redirect('/login');
  }

  return (
    <>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">
              Documentation
            </h1>
            <p className="text-slate-300 text-lg">
              Everything you need to know about CatalogAI
            </p>
          </div>

          {/* Layout: Sidebar + Content */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <DocsSidebar />

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-12">
              {/* Quick Start Guide */}
              <DocsSection id="quick-start" title="Quick Start Guide" icon={Zap}>
                <p className="text-slate-300 leading-relaxed">
                  Get started with CatalogAI in just a few minutes. Follow these simple steps to generate your first AI-powered product catalog.
                </p>

                <InfoBox type="info" title="Estimated Time">
                  The entire process takes approximately 15-20 minutes for your first catalog, including data preparation.
                </InfoBox>

                <QuickStartCard steps={quickStartSteps} />
              </DocsSection>

              {/* Platform Specifications */}
              <DocsSection id="platforms" title="Platform Specifications" icon={Layers}>
                <p className="text-slate-300 leading-relaxed mb-4">
                  CatalogAI supports both WooCommerce and Shopify platforms. Each platform has specific requirements and column specifications.
                </p>

                <InfoBox type="warning" title="Important">
                  Make sure to download the correct template for your platform. Using the wrong template will result in validation errors.
                </InfoBox>

                <PlatformTabs
                  platforms={platformSpecs}
                  wooCommerceColumns={wooCommerceColumns}
                  shopifyColumns={shopifyColumns}
                />
              </DocsSection>

              {/* Validation Rules */}
              <DocsSection id="validation" title="Validation Rules" icon={CheckSquare}>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Your uploaded file must pass all validation rules before processing. There are two types of validation issues:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <InfoBox type="error" title="Errors (Blockers)">
                    These must be fixed before processing can begin. They indicate missing required data or invalid formats that would cause import failures.
                  </InfoBox>

                  <InfoBox type="warning" title="Warnings (Suggestions)">
                    These are recommendations for better data quality. Processing can continue with warnings, but fixing them improves results.
                  </InfoBox>
                </div>

                <ValidationTable rules={validationRules} />
              </DocsSection>

              {/* Excel File Guide */}
              <DocsSection id="excel-guide" title="Excel File Guide" icon={FileSpreadsheet}>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Follow these guidelines to prepare your Excel file for upload and processing.
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">File Format Requirements</h3>
                    <ul className="space-y-2 text-slate-300">
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400 mt-1">•</span>
                        <span>Supported formats: Excel (.xlsx) or CSV (.csv)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400 mt-1">•</span>
                        <span>Maximum file size: 50 MB</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400 mt-1">•</span>
                        <span>Maximum products per file: Based on your plan (50-unlimited)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400 mt-1">•</span>
                        <span>First row must contain column headers (exactly as in template)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400 mt-1">•</span>
                        <span>Data starts from row 2</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Data Formatting</h3>
                    <div className="space-y-3">
                      <div className="rounded-lg bg-white/5 border border-white/10 p-4">
                        <h4 className="font-semibold text-white mb-2">Dates</h4>
                        <p className="text-slate-300 text-sm mb-2">Use ISO format: YYYY-MM-DD</p>
                        <CodeBlock
                          code="2024-12-25"
                          language="csv"
                        />
                      </div>

                      <div className="rounded-lg bg-white/5 border border-white/10 p-4">
                        <h4 className="font-semibold text-white mb-2">Prices</h4>
                        <p className="text-slate-300 text-sm mb-2">Use decimal format without currency symbols</p>
                        <CodeBlock
                          code="99.99"
                          language="csv"
                        />
                      </div>

                      <div className="rounded-lg bg-white/5 border border-white/10 p-4">
                        <h4 className="font-semibold text-white mb-2">Multiple Values</h4>
                        <p className="text-slate-300 text-sm mb-2">Use commas to separate multiple values (categories, tags, images)</p>
                        <CodeBlock
                          code="Electronics, Audio, Headphones"
                          language="csv"
                        />
                      </div>

                      <div className="rounded-lg bg-white/5 border border-white/10 p-4">
                        <h4 className="font-semibold text-white mb-2">Boolean Values</h4>
                        <p className="text-slate-300 text-sm mb-2">Use 1 for true, 0 for false</p>
                        <CodeBlock
                          code="Published: 1
Featured: 0"
                          language="csv"
                        />
                      </div>
                    </div>
                  </div>

                  <InfoBox type="success" title="Pro Tip">
                    Download the template first and use it as a reference. The templates include example data and proper formatting for all columns.
                  </InfoBox>
                </div>
              </DocsSection>

              {/* AI-Generated Content */}
              <DocsSection id="ai-content" title="AI-Generated Content" icon={Sparkles}>
                <p className="text-slate-300 leading-relaxed mb-4">
                  CatalogAI uses Claude AI to generate high-quality, SEO-optimized content for your products. Here's what gets generated automatically.
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">What AI Generates</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { title: 'Product Descriptions', desc: 'Detailed, engaging descriptions highlighting features and benefits' },
                        { title: 'Short Descriptions', desc: 'Concise summaries perfect for product listings' },
                        { title: 'SEO Titles', desc: 'Search-optimized titles with relevant keywords' },
                        { title: 'Meta Descriptions', desc: '50-160 character descriptions for search results' },
                        { title: 'Categories', desc: 'Intelligent categorization based on product attributes' },
                        { title: 'Tags', desc: 'Relevant tags for better discoverability' },
                      ].map((item) => (
                        <div
                          key={item.title}
                          className="rounded-lg bg-purple-500/5 border border-purple-500/20 p-4"
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="w-4 h-4 text-purple-400" />
                            <h4 className="font-semibold text-white">{item.title}</h4>
                          </div>
                          <p className="text-slate-300 text-sm">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">How It Works</h3>
                    <ol className="space-y-3">
                      {[
                        'AI analyzes your product name, existing data, and attributes',
                        'Generates content using industry best practices and SEO guidelines',
                        'Optimizes for your target platform (WooCommerce or Shopify)',
                        'Ensures consistency across your entire catalog'
                      ].map((step, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-bold">
                            {index + 1}
                          </div>
                          <span className="text-slate-300 mt-0.5">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <InfoBox type="info" title="Can I Use My Own Content?">
                    Yes! If you provide your own descriptions, titles, or categories, AI will respect them. AI only fills in empty fields.
                  </InfoBox>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">SEO Optimization</h3>
                    <p className="text-slate-300 mb-3">
                      AI-generated content is optimized for search engines using:
                    </p>
                    <ul className="space-y-2 text-slate-300">
                      {[
                        'Relevant keywords naturally incorporated into text',
                        'Proper title length (50-60 characters)',
                        'Meta descriptions within 150-160 characters',
                        'Compelling copy that encourages clicks',
                        'Structured data-friendly formatting'
                      ].map((item, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-emerald-400 mt-1">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </DocsSection>

              {/* Troubleshooting */}
              <DocsSection id="troubleshooting" title="Troubleshooting & FAQ" icon={HelpCircle}>
                <p className="text-slate-300 leading-relaxed mb-6">
                  Find answers to common questions and solutions to frequent issues.
                </p>

                <TroubleshootingAccordion items={faqItems} />
              </DocsSection>

              {/* Best Practices */}
              <DocsSection id="best-practices" title="Best Practices" icon={Lightbulb}>
                <p className="text-slate-300 leading-relaxed mb-6">
                  Follow these recommendations to get the best results from CatalogAI.
                </p>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-4">Data Preparation</h3>
                    <div className="space-y-3">
                      {[
                        {
                          title: 'Use Consistent SKU Format',
                          desc: 'Choose a SKU format and stick with it across all products (e.g., BRAND-CATEGORY-001)'
                        },
                        {
                          title: 'Include All Required Fields',
                          desc: 'Fill in all required columns before upload to avoid validation errors'
                        },
                        {
                          title: 'Provide Quality Base Data',
                          desc: 'Better input data = better AI-generated content. Include accurate product names and attributes'
                        },
                        {
                          title: 'Use Descriptive Product Names',
                          desc: 'Product names like \"Wireless Bluetooth Headphones\" help AI generate better content than \"Product 123\"'
                        }
                      ].map((item, index) => (
                        <div
                          key={index}
                          className="rounded-lg bg-white/5 border border-white/10 p-4"
                        >
                          <h4 className="font-semibold text-cyan-400 mb-2">{item.title}</h4>
                          <p className="text-slate-300 text-sm">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-4">Image Optimization</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <InfoBox type="success" title="Do">
                        <ul className="space-y-1 text-sm">
                          <li>• Use high-quality images (min 1000x1000px)</li>
                          <li>• Host images on fast, reliable CDNs</li>
                          <li>• Use HTTPS URLs only</li>
                          <li>• Optimize file sizes (under 500KB)</li>
                          <li>• Use .jpg or .webp formats</li>
                        </ul>
                      </InfoBox>
                      <InfoBox type="error" title="Don't">
                        <ul className="space-y-1 text-sm">
                          <li>• Use low-resolution images</li>
                          <li>• Link to password-protected images</li>
                          <li>• Use HTTP (non-secure) URLs</li>
                          <li>• Upload massive files (over 5MB)</li>
                          <li>• Use exotic image formats</li>
                        </ul>
                      </InfoBox>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-4">Pricing Strategy</h3>
                    <div className="space-y-3">
                      <div className="rounded-lg bg-white/5 border border-white/10 p-4">
                        <h4 className="font-semibold text-white mb-2">Regular vs Sale Pricing</h4>
                        <p className="text-slate-300 text-sm mb-3">
                          Use sale pricing strategically to highlight discounts and drive conversions.
                        </p>
                        <CodeBlock
                          code="Regular price: 99.99
Sale price: 79.99
Date on sale from: 2024-12-01
Date on sale to: 2024-12-31"
                          language="csv"
                        />
                      </div>

                      <InfoBox type="warning" title="Pricing Tip">
                        Ensure sale prices are always lower than regular prices. The system will reject catalogs with sale prices higher than regular prices.
                      </InfoBox>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-4">Inventory Management</h3>
                    <ul className="space-y-2 text-slate-300">
                      {[
                        'Keep stock levels accurate to prevent overselling',
                        'Use backorder settings appropriately for out-of-stock items',
                        'Set low stock thresholds to get alerts before running out',
                        'Update inventory regularly after processing orders'
                      ].map((item, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-cyan-400 mt-1">→</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <InfoBox type="info" title="Need More Help?">
                    If you're still having issues or have questions not covered here, please contact our support team or check our community forum.
                  </InfoBox>
                </div>
              </DocsSection>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
