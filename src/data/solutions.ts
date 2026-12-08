/**
 * Solutions preview data derived from products.
 * Used for homepage SolutionsPreview section.
 */

import { products } from './products';
import type { IllustrationVariant } from './products';

export interface SolutionPreview {
  id: string;
  title: string;
  shortDesc: string;
  illustration: IllustrationVariant;
  category: string;
}

export const solutions: SolutionPreview[] = products.map(p => ({
  id: p.id,
  title: p.title,
  shortDesc: p.short,
  illustration: p.illustration,
  category: p.tagline.split('.')[0], // Use first part of tagline as category
}));