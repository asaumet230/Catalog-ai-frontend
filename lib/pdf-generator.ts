import { jsPDF } from 'jspdf';
import type { Product } from '../types';

export class PDFGenerator {
  static async generate(
    products: Product[],
    options: {
      companyName?: string;
      showPrices?: boolean;
    }
  ): Promise<Blob> {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    let yPos = margin;

    doc.setFontSize(24);
    doc.setTextColor(6, 182, 212);
    doc.text(options.companyName || 'Product Catalog', margin, yPos);
    yPos += 15;

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated on ${new Date().toLocaleDateString()}`, margin, yPos);
    yPos += 15;

    for (const product of products) {
      if (yPos > pageHeight - 60) {
        doc.addPage();
        yPos = margin;
      }

      doc.setFontSize(14);
      doc.setTextColor(0, 0, 0);
      doc.text(product.name, margin, yPos);
      yPos += 7;

      doc.setFontSize(9);
      doc.setTextColor(100, 100, 100);
      doc.text(`SKU: ${product.sku}`, margin, yPos);
      yPos += 5;

      if (options.showPrices) {
        doc.setFontSize(12);
        doc.setTextColor(6, 182, 212);
        doc.text(`$${product.price.toFixed(2)}`, margin, yPos);
        yPos += 7;
      }

      doc.setFontSize(10);
      doc.setTextColor(60, 60, 60);
      const splitDesc = doc.splitTextToSize(product.description, pageWidth - (margin * 2));
      doc.text(splitDesc, margin, yPos);
      yPos += (splitDesc.length * 5) + 10;

      doc.setDrawColor(200, 200, 200);
      doc.line(margin, yPos, pageWidth - margin, yPos);
      yPos += 10;
    }

    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(`Page ${i} of ${totalPages}`, pageWidth / 2, pageHeight - 10, { align: 'center' });
    }

    return doc.output('blob');
  }

  static downloadPDF(blob: Blob, filename: string): void {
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
