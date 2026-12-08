import { z } from 'zod';

/** `GET storefront/invoices/:token` → InvoicePublicView (abzar/api `InvoicesService.toPublicView`). */
const partySchema = z.object({
  name: z.string(),
  companyName: z.string().nullable().optional(),
  nationalId: z.string().nullable().optional(),
  economicCode: z.string().nullable().optional(),
  registrationNo: z.string().nullable().optional(),
  mobile: z.string().nullable().optional(),
  phone: z.string().nullable().optional(),
  postalCode: z.string().nullable().optional(),
  address: z.string().nullable().optional(),
  instagram: z.string().nullable().optional(),
});

const lineSchema = z.object({
  title: z.string(),
  sku: z.string().nullable(),
  unit: z.string(),
  qty: z.number().int(),
  unitPrice: z.number().int(),
  discount: z.number().int(),
  lineTotal: z.number().int(),
});

export const publicInvoiceSchema = z.object({
  kind: z.enum(['proforma', 'invoice']),
  kindLabel: z.string(),
  number: z.string(),
  status: z.enum(['issued', 'converted', 'cancelled']),
  statusLabel: z.string(),
  seller: partySchema,
  customer: partySchema,
  items: z.array(lineSchema),
  subtotal: z.number().int(),
  discountAmount: z.number().int(),
  shippingCost: z.number().int(),
  taxPercent: z.number().int(),
  taxAmount: z.number().int(),
  total: z.number().int(),
  note: z.string().nullable(),
  attachment: z.string().nullable().optional(),
  orderNumber: z.string().nullable(),
  issuedAt: z.string(),
  validUntil: z.string().nullable(),
  cancelledAt: z.string().nullable(),
});

export type PublicInvoice = z.infer<typeof publicInvoiceSchema>;
export type InvoiceParty = z.infer<typeof partySchema>;
export type InvoiceLine = z.infer<typeof lineSchema>;

/** Shape of the 32-char `publicToken` — reject anything else before calling the API. */
export const invoiceTokenSchema = z.string().regex(/^[A-Za-z0-9_-]{32}$/);
