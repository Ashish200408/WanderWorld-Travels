import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Clock, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { destinationFor, formatPrice, type Destination, type TourPackage } from '@/lib/travel-data';
export function DestinationCard({ destination: d }: { destination: Destination }) {
 return <Link to="/destination/$slug" params={{ slug: d.slug }} className="destination-card"><img src={d.image} alt={`${d.name}, ${d.country}`} loading="lazy"/><div className="destination-shade"/><div className="destination-label"><span>{d.country}</span><h3>{d.name}</h3></div><span className="destination-arrow" aria-label="View details"><ArrowUpRight size={20}/></span></Link>;
}
export function PackageCard({ tour: p }: { tour: TourPackage }) {
 const d = destinationFor(p.destination); if (!d) return null;
 return <article className="package-card"><Link to="/package/$slug" params={{ slug: p.slug }} className="package-photo"><img src={d.image} alt={p.title} loading="lazy"/><span className="photo-tag">{p.label}</span></Link><div className="package-body"><span className="small-location"><MapPin size={13}/>{d.name}, {d.country}</span><Link to="/package/$slug" params={{ slug: p.slug }}><h3>{p.title}</h3></Link><p className="package-duration"><Clock size={14}/>{p.days} days · {p.nights} nights</p><div className="package-bottom"><div><span className="sample-label">Sample price · per person</span><strong>{formatPrice(p.price)}</strong></div><Button asChild variant="outline" size="icon"><Link to="/package/$slug" params={{ slug: p.slug }} aria-label={`View ${p.title}`}><ArrowRight/></Link></Button></div></div></article>;
}
