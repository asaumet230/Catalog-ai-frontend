import Anthropic from '@anthropic-ai/sdk';

export class AIService {
  private client: Anthropic;

  constructor(apiKey: string) {
    this.client = new Anthropic({ apiKey });
  }

  async generateProductDescription(
    productName: string,
    brand?: string,
    category?: string
  ): Promise<string> {
    const prompt = `Generate a compelling, SEO-optimized product description for:
Product: ${productName}
${brand ? `Brand: ${brand}` : ''}
${category ? `Category: ${category}` : ''}

Requirements:
- 2-3 sentences
- Highlight key features and benefits
- Include relevant keywords naturally
- Professional but engaging tone

Return ONLY the description, no additional text.`;

    const message = await this.client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 500,
      messages: [{ role: 'user', content: prompt }]
    });

    const content = message.content[0];
    return content.type === 'text' ? content.text : '';
  }

  async generateProductFeatures(
    productName: string,
    description: string
  ): Promise<string[]> {
    const prompt = `Based on this product, list 3-5 key features:
Product: ${productName}
Description: ${description}

Return ONLY a JSON array of strings, like: ["feature 1", "feature 2", "feature 3"]`;

    const message = await this.client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 300,
      messages: [{ role: 'user', content: prompt }]
    });

    const content = message.content[0];
    if (content.type === 'text') {
      try {
        const cleaned = content.text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        return JSON.parse(cleaned);
      } catch {
        return [];
      }
    }
    return [];
  }

  async categorizeProduct(productName: string, description: string): Promise<string> {
    const prompt = `Categorize this product into a single, broad e-commerce category:
Product: ${productName}
Description: ${description}

Common categories: Electronics, Clothing, Home & Garden, Sports, Beauty, Toys, Books, Food, etc.
Return ONLY the category name, nothing else.`;

    const message = await this.client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 50,
      messages: [{ role: 'user', content: prompt }]
    });

    const content = message.content[0];
    return content.type === 'text' ? content.text.trim() : 'General';
  }
}
