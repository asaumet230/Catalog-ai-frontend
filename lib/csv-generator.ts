import Papa from 'papaparse';
import type { Product, Platform } from '../types';

export class CSVGenerator {
  static generate(products: Product[], platform: Platform): string {
    switch (platform) {
      case 'shopify':
        return this.generateShopify(products);
      case 'woocommerce':
        return this.generateWooCommerce(products);
      case 'bigcommerce':
        return this.generateBigCommerce(products);
      case 'magento':
        return this.generateMagento(products);
      default:
        return this.generateGeneric(products);
    }
  }

  private static generateShopify(products: Product[]): string {
    const rows = products.map(p => ({
      'Handle': p.name.toLowerCase().replace(/\s+/g, '-'),
      'Title': p.name,
      'Body (HTML)': p.description || '',
      'Vendor': p.brand || '',
      'Product Category': p.category || '',
      'Type': '',
      'Tags': '',
      'Published': 'TRUE',
      'Option1 Name': '',
      'Option1 Value': '',
      'Option1 Linked To': '',
      'Option2 Name': '',
      'Option2 Value': '',
      'Option2 Linked To': '',
      'Option3 Name': '',
      'Option3 Value': '',
      'Option3 Linked To': '',
      'Variant SKU': p.sku,
      'Variant Grams': '',
      'Variant Inventory Tracker': 'shopify',
      'Variant Inventory Qty': '100',
      'Variant Inventory Policy': 'deny',
      'Variant Fulfillment Service': 'manual',
      'Variant Price': p.price,
      'Variant Compare At Price': '',
      'Variant Requires Shipping': 'TRUE',
      'Variant Taxable': 'TRUE',
      'Unit Price Total Measure': '',
      'Unit Price Total Measure Unit': '',
      'Unit Price Base Measure': '',
      'Unit Price Base Measure Unit': '',
      'Variant Barcode': '',
      'Image Src': p.imageUrl || '',
      'Image Position': '1',
      'Image Alt Text': p.name,
      'Gift Card': 'FALSE',
      'SEO Title': p.name,
      'SEO Description': p.description || '',
      'Variant Image': '',
      'Variant Weight Unit': 'g',
      'Variant Tax Code': '',
      'Cost per item': '',
      'Status': 'active'
    }));
    return Papa.unparse(rows);
  }

  private static generateWooCommerce(products: Product[]): string {
    const rows = products.map(p => ({
      'ID': '',
      'Type': 'simple',
      'SKU': p.sku,
      'GTIN, UPC, EAN, or ISBN': '',
      'Name': p.name,
      'Published': '1',
      'Is featured?': '0',
      'Visibility in catalog': 'visible',
      'Short description': p.description?.substring(0, 120) || '',
      'Description': p.description || '',
      'Date sale price starts': '',
      'Date sale price ends': '',
      'Tax status': 'taxable',
      'Tax class': 'standard',
      'In stock?': '1',
      'Stock': '100',
      'Low stock amount': '',
      'Backorders allowed?': '0',
      'Sold individually?': '0',
      'Weight (g)': '',
      'Length (cm)': '',
      'Width (cm)': '',
      'Height (cm)': '',
      'Allow customer reviews?': '1',
      'Purchase note': '',
      'Sale price': '',
      'Regular price': p.price,
      'Categories': p.category || '',
      'Tags': '',
      'Shipping class': '',
      'Images': p.imageUrl || '',
      'Download limit': '',
      'Download expiry days': '',
      'Parent': '',
      'Upsells': '',
      'Cross-sells': '',
      'External URL': '',
      'Button text': '',
      'Position': '0',
      'Attribute 1 name': '',
      'Attribute 1 value(s)': '',
      'Attribute 1 visible': '',
      'Attribute 1 global': '',
      'Attribute 2 name': '',
      'Attribute 2 value(s)': '',
      'Attribute 2 visible': '',
      'Attribute 2 global': '',
      'Attribute 3 name': '',
      'Attribute 3 value(s)': '',
      'Attribute 3 visible': '',
      'Attribute 3 global': '',
    }));
    return Papa.unparse(rows);
  }

  private static generateBigCommerce(products: Product[]): string {
    const rows = products.map(p => ({
      'Product Name': p.name,
      'Product Code': p.sku,
      'Product Description': p.description,
      'Price': p.price,
      'Brand': p.brand || '',
      'Categories': p.category || '',
      'Image File': p.imageUrl || '',
      'Visible?': 'Y',
      'Current Stock Level': '100'
    }));
    return Papa.unparse(rows);
  }

  private static generateMagento(products: Product[]): string {
    const rows = products.map(p => ({
      'sku': p.sku,
      'name': p.name,
      'description': p.description,
      'price': p.price,
      'categories': p.category || '',
      'qty': '100',
      'is_in_stock': '1',
      'visibility': 'Catalog, Search',
      'product_type': 'simple'
    }));
    return Papa.unparse(rows);
  }

  private static generateGeneric(products: Product[]): string {
    const rows = products.map(p => ({
      'SKU': p.sku,
      'Name': p.name,
      'Description': p.description,
      'Price': p.price,
      'Category': p.category || '',
      'Brand': p.brand || '',
      'Image URL': p.imageUrl || ''
    }));
    return Papa.unparse(rows);
  }

  static downloadCSV(content: string, filename: string): void {
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
