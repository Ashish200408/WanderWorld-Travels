import { z } from 'zod';
const base = {
 name: z.string().trim().min(1, 'Please enter your name.').max(100),
 email: z.string().trim().email('Please enter a valid email address.').max(255),
 phone: z.string().trim().max(30).regex(/^[+\d\s().-]*$/, 'Please enter a valid phone number.'),
 destination: z.string().trim().min(1, 'Please choose a destination.').max(100),
 message: z.string().trim().max(2000),
 website: z.string().max(0, 'Unable to submit this enquiry.'),
};
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Please choose a valid date.').refine(value => { const date = new Date(value); return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10) === value; }, 'Please choose a valid date.');
export const enquirySchema = z.discriminatedUnion('kind', [
 z.object({ ...base, kind: z.literal('contact'), message: z.string().trim().min(1, 'Please tell us about your journey.').max(2000) }),
 z.object({ ...base, kind: z.literal('trip'), departure_date: isoDate, return_date: isoDate, travellers: z.number().int().min(1).max(30), budget: z.number().int().min(1000, 'Please enter a budget of at least ₹1,000.').max(10000000) })
]).superRefine((data, ctx) => {
 if (data.kind !== 'trip') return;
 if (data.departure_date < new Date().toISOString().slice(0,10)) ctx.addIssue({ code: 'custom', path: ['departure_date'], message: 'Departure must be today or later.' });
 if (data.return_date < data.departure_date) ctx.addIssue({ code: 'custom', path: ['return_date'], message: 'Return date must be on or after departure.' });
});
export type Enquiry = z.infer<typeof enquirySchema>;
