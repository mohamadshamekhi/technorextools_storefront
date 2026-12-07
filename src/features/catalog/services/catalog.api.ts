import 'server-only';

import { apiClient } from '@/lib/api-client';

import {
  brandListSchema,
  categoryTreeSchema,
  productDetailSchema,
  productListSchema,
} from './catalog.schemas';
import { bundleListSchema, bundleSchema } from './bundles.schemas';
import { productCommentsSchema } from './comments.schemas';
import { productQuestionsSchema } from './pdp.schemas';
import { toProductsQuery, type CatalogParams } from './catalog.query';

/**
 * Server-only fetchers for the public catalog. Every call is unauthenticated
 * (`auth: false`) and ISR-cached for 5 min; revalidate by tag on write paths later.
 */

const BASE = '/storefront/catalog';
const revalidate = 300;

export function getCategoryTree() {
  return apiClient.get(`${BASE}/categories`, categoryTreeSchema, {
    auth: false,
    next: { revalidate, tags: ['catalog:categories'] },
  });
}

export function listBrands() {
  return apiClient.get(`${BASE}/brands`, brandListSchema, {
    auth: false,
    next: { revalidate, tags: ['catalog:brands'] },
  });
}

export function listProducts(
  params: CatalogParams,
  overrides?: Partial<{ category: string; take: number }>,
) {
  return apiClient.get(`${BASE}/products${toProductsQuery(params, overrides)}`, productListSchema, {
    auth: false,
    next: { revalidate, tags: ['catalog:products'] },
  });
}

/** Every live product slug for the sitemap — 100 per request (the API cap), at most 5 000. */
export async function listAllProductSlugs(): Promise<string[]> {
  const first = await listProducts({ sort: 'newest' }, { take: 100 });
  const pages = Math.min(Math.ceil(first.total / 100), 50);
  const rest = await Promise.all(
    Array.from({ length: Math.max(pages - 1, 0) }, (_, i) =>
      listProducts({ sort: 'newest', page: i + 2 }, { take: 100 }).catch(() => null),
    ),
  );
  return [first, ...rest].flatMap((r) => r?.items.map((p) => p.slug) ?? []);
}

export function getProduct(slug: string) {
  return apiClient.get(`${BASE}/products/${encodeURIComponent(slug)}`, productDetailSchema, {
    auth: false,
    next: { revalidate, tags: [`catalog:product:${slug}`] },
  });
}

/**
 * Up to `take` `isFeatured` products' full detail (admin may feature ~20); the hero
 * shows a random 4 of them per visit. Unloadable ones are skipped.
 */
export async function getFeaturedProducts(take = 20) {
  const { items } = await apiClient.get(
    `${BASE}/products?take=${take}&isFeatured=true`,
    productListSchema,
    { auth: false, next: { revalidate, tags: ['catalog:products', 'catalog:featured'] } },
  );
  const details = await Promise.all(items.map((card) => getProduct(card.slug).catch(() => null)));
  return details.filter((product) => product !== null);
}

export function getProductComments(slug: string, opts: { skip?: number; take?: number } = {}) {
  const search = new URLSearchParams({
    skip: String(opts.skip ?? 0),
    take: String(opts.take ?? 10),
  });
  return apiClient.get(
    `${BASE}/products/${encodeURIComponent(slug)}/comments?${search.toString()}`,
    productCommentsSchema,
    { auth: false, next: { revalidate, tags: [`catalog:comments:${slug}`] } },
  );
}

/** Approved Q&A for one product. Also embedded in `getProduct`; fetched alone after a post. */
export function getProductQuestions(slug: string) {
  return apiClient.get(
    `${BASE}/products/${encodeURIComponent(slug)}/questions`,
    productQuestionsSchema,
    { auth: false, next: { revalidate, tags: [`catalog:questions:${slug}`] } },
  );
}

/** Active bundles (fixed baskets of variants sold at one price). */
export function listBundles() {
  return apiClient.get(`${BASE}/bundles`, bundleListSchema, {
    auth: false,
    next: { revalidate, tags: ['catalog:bundles'] },
  });
}

export function getBundle(slug: string) {
  return apiClient.get(`${BASE}/bundles/${encodeURIComponent(slug)}`, bundleSchema, {
    auth: false,
    next: { revalidate, tags: [`catalog:bundle:${slug}`] },
  });
}
