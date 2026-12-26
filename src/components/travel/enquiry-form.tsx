import { useState, type FormEvent } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { ArrowUpRight, CheckCircle2, LoaderCircle, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { destinations } from '@/lib/travel-data';
import { enquirySchema } from '@/lib/enquiry-schema';
import { submitEnquiry } from '@/lib/enquiries.functions';
export function EnquiryForm({ kind, initialDestination = '' }: { kind: 'trip' | 'contact'; initialDestination?: string }) {
 const send = useServerFn(submitEnquiry); const [errors, setErrors] = useState<Record<string,string>>({}); const [busy, setBusy] = useState(false); const [reference, setReference] = useState('');
 async function submit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault(); const f = new FormData(e.currentTarget); const raw = Object.fromEntries(f.entries());
  const parsed = enquirySchema.safeParse(kind === 'trip' ? { ...raw, kind, travellers: Number(raw['travellers']), budget: Number(raw['budget']) } : { ...raw, kind });
  if (!parsed.success) { const next: Record<string,string> = {}; parsed.error.issues.forEach(i => { next[String(i.path[0] ?? 'form')] = i.message; }); setErrors(next); return; }
  setErrors({}); setBusy(true); try { const result = await send({ data: parsed.data }); setReference(result.reference); } catch { setErrors({ form: 'Your enquiry could not be saved. Please try again in a moment.' }); } finally { setBusy(false); }
 }
 const error = (name: string) => errors[name] ? <span id={`${name}-error`} className="field-error">{errors[name]}</span> : null;
 if (reference) return <div className="form-success" role="status"><CheckCircle2 size={50}/><span className="eyebrow">A NEW JOURNEY BEGINS</span><h2>Your enquiry is in.</h2><p>Thank you. Your {kind === 'trip' ? 'trip request' : 'message'} has been saved for the WanderWorld team to review.</p><span className="reference">REFERENCE · {reference}</span><p className="fine-print">This is an enquiry, not a confirmed booking. Email notifications are not enabled for this demonstration.</p><Button variant="outline" onClick={() => setReference('')}>Send another enquiry <ArrowUpRight/></Button></div>;
 return <form onSubmit={submit} noValidate className="enquiry-form"><div className="form-heading"><span className="eyebrow">{kind === 'trip' ? 'YOUR JOURNEY, YOUR WAY' : 'LET’S START A CONVERSATION'}</span><h2>{kind === 'trip' ? 'The details make the difference.' : 'Tell us what you have in mind.'}</h2></div><div className="form-grid">
  <label>Full name<input name="name" maxLength={100} autoComplete="name" placeholder="Your full name" required aria-invalid={Boolean(errors['name'])}/>{error('name')}</label>
  <label>Email address<input name="email" type="email" maxLength={255} autoComplete="email" placeholder="you@example.com" required aria-invalid={Boolean(errors['email'])}/>{error('email')}</label>
  <label>Phone number <span className="optional">(optional)</span><input name="phone" type="tel" maxLength={30} autoComplete="tel" placeholder="+91" aria-invalid={Boolean(errors['phone'])}/>{error('phone')}</label>
  <label>Destination<select name="destination" defaultValue={initialDestination} required aria-invalid={Boolean(errors['destination'])}><option value="">Where would you like to go?</option>{destinations.map(d => <option key={d.slug} value={d.name}>{d.name}</option>)}<option value="Other / undecided">Other / still dreaming</option></select>{error('destination')}</label>
  {kind === 'trip' && <><label>Departure date<input type="date" name="departure_date" min={new Date().toISOString().slice(0,10)} required aria-invalid={Boolean(errors['departure_date'])}/>{error('departure_date')}</label><label>Return date<input type="date" name="return_date" min={new Date().toISOString().slice(0,10)} required aria-invalid={Boolean(errors['return_date'])}/>{error('return_date')}</label><label>Travellers<input type="number" name="travellers" min={1} max={30} defaultValue={2} required aria-invalid={Boolean(errors['travellers'])}/>{error('travellers')}</label><label>Total budget (INR)<input type="number" name="budget" min={1000} max={10000000} step={1000} placeholder="e.g. 100000" required aria-invalid={Boolean(errors['budget'])}/>{error('budget')}</label></>}
  <label className="full-field">{kind === 'trip' ? 'Anything else we should know?' : 'Your message'}{kind === 'trip' && <span className="optional"> (optional)</span>}<textarea name="message" rows={4} maxLength={2000} placeholder="A special occasion, a place you’ve always wanted to see, your ideal pace…" required={kind === 'contact'} aria-invalid={Boolean(errors['message'])}/>{error('message')}</label>
  <div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
 </div>{errors['form'] && <p role="alert" className="field-error">{errors['form']}</p>}<div className="form-submit"><p><ShieldCheck size={16}/>Your details are kept private and used for your enquiry.</p><Button variant="gold" size="lg" disabled={busy} type="submit">{busy ? <><LoaderCircle className="animate-spin"/>Saving enquiry…</> : <>Send Enquiry <ArrowUpRight/></>}</Button></div><p className="fine-print">No payment is taken. This request does not confirm a booking.</p></form>;
}
