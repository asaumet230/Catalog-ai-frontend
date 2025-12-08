import type { ProductListItem } from '@/app/interfaces';

export interface GroupedProduct extends ProductListItem {
  variants?: ProductListItem[];
  variantCount?: number;
  isParent?: boolean;
  priceRange?: { min: number; max: number };
}

/**
 * Extrae el nombre base de un producto, removiendo sufijos comunes de variantes
 */
function extractBaseName(name: string): string {
  console.log(`    🏷️ Extracting base name from: "${name}"`);

  let baseName = name.trim();

  // Primero intentar detectar el patrón general de Shopify: "Product Name - Variant Title"
  // donde Variant Title puede ser cualquier cosa
  const shopifyPattern = / - [^-]+$/;

  // Solo aplicar el patrón general si el nombre tiene un guión seguido de algo
  // y ese "algo" parece ser una variante (contiene números, colores, tallas, etc.)
  const variantIndicators = /\b(size|talla|small|medium|large|xl|xxl|xs|s|m|l|\d+|white|black|red|blue|green|yellow|gray|grey|pink|purple|orange|brown)\b/gi;

  const parts = name.split(' - ');
  if (parts.length >= 2) {
    const lastPart = parts[parts.length - 1];
    console.log(`      🔍 Checking last part: "${lastPart}"`);

    // Si la última parte parece ser una variante, removela
    if (variantIndicators.test(lastPart)) {
      baseName = parts.slice(0, -1).join(' - ');
      console.log(`      ✅ Detected variant pattern, base name: "${baseName}"`);
    }
  }

  // Si no se detectó con el patrón general, probar patrones específicos
  if (baseName === name) {
    const patterns = [
      // Patrones con " - Size X, Color"
      / - Size \d+,\s*\w+$/gi,
      // Patrones con " - Size X"
      / - Size \d+$/gi,
      // Patrones con " - Talla X, Color"
      / - Talla \d+,\s*\w+$/gi,
      // Patrones con " - Color: X"
      / - Color:\s*\w+$/gi,
      // Patrones con " - X, Y" (ej: " - Small, Red")
      / - (Small|Medium|Large|XL|XXL|XS|S|M|L),\s*\w+$/gi,
      // Patrones simples de talla
      / - (Small|Medium|Large|XL|XXL|XS|S|M|L)$/gi,
      / - (Talla|Size)\s+(\d+|XS|S|M|L|XL|XXL)$/gi,
      // Patrones entre paréntesis
      / \((Small|Medium|Large|XL|XXL|XS|S|M|L)\)$/gi,
      / \(Size \d+\)$/gi,
      // Patrones de medidas
      / - \d+ ?(cm|mm|kg|g|oz|lb)$/gi,
    ];

    patterns.forEach((pattern) => {
      const before = baseName;
      baseName = baseName.replace(pattern, '').trim();
      if (before !== baseName) {
        console.log(`      🔄 Pattern matched, cleaned: "${baseName}"`);
      }
    });
  }

  console.log(`      ✨ Final base name: "${baseName}"`);
  return baseName || name;
}

/**
 * Verifica si dos productos son variantes del mismo producto
 */
function areVariants(product1: ProductListItem, product2: ProductListItem): boolean {
  // Mismo catálogo y plataforma
  if (product1.catalogId !== product2.catalogId || product1.platform !== product2.platform) {
    console.log(`    ❌ Different catalog or platform`);
    return false;
  }

  // Comparar nombres base
  const baseName1 = extractBaseName(product1.name);
  const baseName2 = extractBaseName(product2.name);

  console.log(`    🔤 Comparing base names: "${baseName1}" vs "${baseName2}"`);

  // Si los nombres base son muy similares (al menos 70% de coincidencia)
  const similarity = calculateSimilarity(baseName1, baseName2);
  console.log(`    📊 Name similarity: ${(similarity * 100).toFixed(1)}%`);

  if (similarity < 0.7) {
    console.log(`    ❌ Similarity too low (< 70%)`);
    return false;
  }

  // Si tienen el mismo SKU base (antes del guión o variante)
  const skuBase1 = product1.sku.split('-')[0].split('_')[0];
  const skuBase2 = product2.sku.split('-')[0].split('_')[0];

  console.log(`    🏷️ Comparing SKU bases: "${skuBase1}" vs "${skuBase2}"`);

  const result = skuBase1 === skuBase2 || baseName1 === baseName2;
  console.log(`    ${result ? '✅' : '❌'} Final result: ${result ? 'ARE VARIANTS' : 'NOT VARIANTS'}`);

  return result;
}

/**
 * Calcula la similitud entre dos strings (0 a 1)
 */
function calculateSimilarity(str1: string, str2: string): number {
  const longer = str1.length > str2.length ? str1 : str2;
  const shorter = str1.length > str2.length ? str2 : str1;

  if (longer.length === 0) return 1.0;

  const editDistance = levenshteinDistance(longer.toLowerCase(), shorter.toLowerCase());
  return (longer.length - editDistance) / longer.length;
}

/**
 * Calcula la distancia de Levenshtein entre dos strings
 */
function levenshteinDistance(str1: string, str2: string): number {
  const matrix: number[][] = [];

  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }

  return matrix[str2.length][str1.length];
}

/**
 * Agrupa productos variables y devuelve una lista con productos padre e hijos
 */
export function groupVariableProducts(products: ProductListItem[]): GroupedProduct[] {
  const grouped: GroupedProduct[] = [];
  const processedIds = new Set<string>();

  console.log('🔍 Starting product grouping with', products.length, 'products');

  products.forEach((product, index) => {
    if (processedIds.has(product.id)) {
      console.log(`⏭️ Skipping product ${index + 1}: Already processed - ${product.name}`);
      return;
    }

    console.log(`\n📦 Analyzing product ${index + 1}:`, {
      name: product.name,
      sku: product.sku,
      catalogId: product.catalogId,
      platform: product.platform,
    });

    // Buscar variantes de este producto
    const variants = products.filter(
      (p) => {
        if (p.id === product.id || processedIds.has(p.id)) {
          return false;
        }
        const isVariant = areVariants(product, p);
        if (isVariant) {
          console.log(`  ✅ Found variant:`, {
            name: p.name,
            sku: p.sku,
          });
        }
        return isVariant;
      }
    );

    console.log(`  📊 Found ${variants.length} variants`);

    if (variants.length > 0) {
      // Es un producto variable
      processedIds.add(product.id);
      variants.forEach((v) => processedIds.add(v.id));

      // Calcular rango de precios
      const allVariants = [product, ...variants];
      const allPrices = allVariants.map((v) => v.price);
      const priceRange = {
        min: Math.min(...allPrices),
        max: Math.max(...allPrices),
      };

      // Encontrar el producto con el nombre más corto (probablemente el base sin variantes)
      // o usar el nombre base extraído del primero
      const baseName = extractBaseName(product.name);

      // Buscar si algún producto tiene exactamente ese nombre base (sin sufijos)
      const baseProduct = allVariants.find(v => v.name.trim() === baseName) || product;

      console.log(`  🎯 Creating parent product: "${baseName}" with ${variants.length + 1} total variants`);
      console.log(`     Using product ID: ${baseProduct.id} as base`);

      grouped.push({
        ...baseProduct,
        name: baseName,
        variants: allVariants.filter(v => v.id !== baseProduct.id),
        variantCount: variants.length + 1,
        isParent: true,
        priceRange,
      });
    } else {
      // Producto simple
      processedIds.add(product.id);
      console.log(`  📝 Adding as simple product (no variants found)`);
      grouped.push({
        ...product,
        isParent: false,
      });
    }
  });

  console.log(`\n✅ Grouping complete: ${grouped.length} grouped items from ${products.length} products`);
  return grouped;
}
