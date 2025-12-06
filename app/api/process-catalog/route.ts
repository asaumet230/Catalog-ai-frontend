import { NextRequest, NextResponse } from 'next/server';
import { AIService } from '@/lib/ai-service';
import { calculatePrice, generateSKU } from '@/lib/utils';
import Papa from 'papaparse';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const mode = formData.get('mode') as string;
    const markup = Number(formData.get('markup') || 0);
    const productFile = formData.get('productFile') as File;

    if (!productFile) {
      return NextResponse.json(
        { success: false, error: 'No product file provided' },
        { status: 400 }
      );
    }

    const text = await productFile.text();
    const parsed = Papa.parse(text, { header: true, skipEmptyLines: true });

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error('Missing ANTHROPIC_API_KEY');
    }

    const aiService = new AIService(apiKey);
    const products = [];

    for (let i = 0; i < parsed.data.length; i++) {
      const row: any = parsed.data[i];

      if (mode === 'generate') {
        const productName = row.name || row.Name || row.product_name || row['Product Name'];
        if (!productName) continue;

        const brand = row.brand || row.Brand || '';
        const basePrice = parseFloat(row.price || row.Price || '0');

        const description = await aiService.generateProductDescription(productName, brand);
        const category = await aiService.categorizeProduct(productName, description);
        const features = await aiService.generateProductFeatures(productName, description);

        const finalPrice = basePrice > 0 ? calculatePrice(basePrice, markup) : 0;

        products.push({
          id: `prod_${Date.now()}_${i}`,
          name: productName,
          sku: row.sku || row.SKU || generateSKU(productName, i),
          price: finalPrice,
          description,
          features,
          category,
          brand,
          matched: true,
          confidence: 100
        });
      } else {
        products.push({
          id: `prod_${Date.now()}_${i}`,
          name: row.name || row.Name || row.product_name,
          sku: row.sku || row.SKU,
          price: parseFloat(row.price || row.Price || '0'),
          description: row.description || row.Description || '',
          category: row.category || row.Category || '',
          brand: row.brand || row.Brand || '',
          matched: true,
          confidence: 95
        });
      }
    }

    return NextResponse.json({
      success: true,
      data: { products, jobId: `job_${Date.now()}` }
    });

  } catch (error) {
    console.error('Processing error:', error);
    return NextResponse.json(
      { success: false, error: 'Processing failed' },
      { status: 500 }
    );
  }
}
