import 'server-only';

import { cache } from 'react';

import { ApiError, apiClient } from '@/lib/api-client';

import { invoiceTokenSchema, publicInvoiceSchema, type PublicInvoice } from './invoice.schemas';

/**
 * Public, token-addressed invoice/proforma. Never cached — an admin may cancel or convert it.
 * Returns `null` for a malformed or unknown token (the page renders 404).
 */
export const getPublicInvoice = cache(async (token: string): Promise<PublicInvoice | null> => {
  if (!invoiceTokenSchema.safeParse(token).success) return null;
  try {
    return await apiClient.get(`/storefront/invoices/${token}`, publicInvoiceSchema, {
      auth: false,
      cache: 'no-store',
    });
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
});
