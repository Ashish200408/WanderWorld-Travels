import { createServerFn } from '@tanstack/react-start';
import { enquirySchema } from './enquiry-schema';
export const submitEnquiry = createServerFn({ method: 'POST' })
 .inputValidator((input: unknown) => enquirySchema.parse(input))
 .handler(async ({ data }) => {
  // Public write-only lead capture: validated fields only; no public read endpoint.
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { website: _honeypot, ...row } = data;
  const id = crypto.randomUUID();
  const { error } = await supabaseAdmin.from('travel_enquiries').insert({ ...row, id });
  if (error) throw new Error('Your enquiry could not be saved. Please try again.');
  return { reference: id.slice(0,8).toUpperCase() };
 });
