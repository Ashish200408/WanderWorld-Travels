import { describe, expect, it } from 'vitest';
import { enquirySchema } from '@/lib/enquiry-schema';
import { destinations } from '@/lib/travel-data';
const future = '2099-01-10';
describe('travel rules', () => {
 it('offers exactly the requested destinations', () => { expect(destinations.map(d => d.name)).toEqual(['Bali','Switzerland','Dubai','Maldives','Paris','Kerala','Singapore']); });
 it('rejects trip return dates before departure', () => { const r = enquirySchema.safeParse({ kind: 'trip', name: 'Asha', email: 'asha@example.com', phone: '', destination: 'Bali', message: '', website: '', departure_date: future, return_date: '2099-01-09', travellers: 2, budget: 100000 }); expect(r.success).toBe(false); });
 it('requires a contact message', () => { const r = enquirySchema.safeParse({ kind: 'contact', name: 'Asha', email: 'asha@example.com', phone: '', destination: 'Bali', message: ' ', website: '' }); expect(r.success).toBe(false); });
});
