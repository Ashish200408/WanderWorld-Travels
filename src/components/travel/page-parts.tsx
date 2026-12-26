import { Link } from '@tanstack/react-router';
import { ArrowRight, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) { return <section className="page-intro"><div className="container"><span className="eyebrow"><span/>{eyebrow}</span><h1>{title}</h1><p>{description}</p></div></section>; }
export function TripCTA() { return <section className="trip-cta"><div className="container"><Compass className="cta-compass" size={45}/><div><span className="eyebrow">A JOURNEY THAT’S YOURS</span><h2>Let’s make your next chapter extraordinary.</h2><p>Your ideas, our thoughtful planning. A world of possibilities.</p></div><Button asChild variant="gold" size="lg"><Link to="/plan-your-trip">Plan your trip <ArrowRight/></Link></Button></div></section>; }
